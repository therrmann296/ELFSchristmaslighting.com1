import type { Express } from "express";
import express from "express";
import { createServer, type Server } from "http";
import session from "express-session";
import rateLimit from "express-rate-limit";
import ConnectPgSimple from "connect-pg-simple";
import { storage } from "./storage";
import { insertQuoteRequestSchema, insertUserSchema, type InsertQuoteRequest } from "@shared/schema";
import { z } from "zod";
import multer from "multer";
import path from "path";
import fs from "fs/promises";
import bcrypt from "bcryptjs";
import { GoHighLevelService } from "./gohighlevel";
import { EmailService } from "./emailService";

const PgSession = ConnectPgSimple(session);

// Extend Express session
declare module 'express-session' {
  interface SessionData {
    userId?: string;
    isAdmin?: boolean;
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Configure session middleware with enhanced security
  let sessionSecret = process.env.SESSION_SECRET;
  if (!sessionSecret) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('SESSION_SECRET environment variable is required in production');
    }
    console.warn('WARNING: Using default session secret in development. Set SESSION_SECRET env var.');
    sessionSecret = 'dev-session-secret-' + Math.random().toString(36);
  }

  // Use production-ready session store in production
  let sessionStore: any = undefined;
  if (process.env.NODE_ENV === 'production') {
    if (!process.env.DATABASE_URL) {
      throw new Error('DATABASE_URL is required in production for secure session storage');
    }
    sessionStore = new PgSession({
      conString: process.env.DATABASE_URL,
      tableName: 'session',
      createTableIfMissing: true,
      ttl: 24 * 60 * 60 // 24 hours TTL
    });
  }
  // Use MemoryStore only in development
  
  app.use(session({
    store: sessionStore,
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === 'production',
      httpOnly: true,
      sameSite: 'strict', // Enhanced CSRF protection
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
  }));

  // Rate limiting for authentication endpoints
  const authRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // 5 attempts per window
    message: { success: false, message: 'Too many login attempts, please try again later' },
    standardHeaders: true,
    legacyHeaders: false,
  });

  // Middleware to check if user is authenticated admin
  const requireAuth = (req: any, res: any, next: any) => {
    if (req.session?.isAdmin) {
      next();
    } else {
      res.status(401).json({ success: false, message: 'Unauthorized' });
    }
  };
  // Set up multer for file uploads with security restrictions
  const upload = multer({ 
    dest: 'uploads/',
    limits: {
      fileSize: 10 * 1024 * 1024 // 10MB limit
    },
    fileFilter: (req, file, cb) => {
      // Only allow image files
      const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
      const allowedExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];
      
      const fileExtension = path.extname(file.originalname).toLowerCase();
      
      if (allowedMimeTypes.includes(file.mimetype) && allowedExtensions.includes(fileExtension)) {
        cb(null, true);
      } else {
        const error = new Error('Only image files (JPEG, PNG, WebP, GIF) are allowed') as any;
        error.code = 'INVALID_FILE_TYPE';
        cb(error);
      }
    }
  });

  // Ensure uploads directory exists
  await fs.mkdir('uploads', { recursive: true });

  // Quote request endpoint
  app.post('/api/quote-request', upload.single('photo'), async (req, res) => {
    try {
      // Parse and validate the request body
      const quoteData = {
        name: req.body.name?.trim() || '',
        email: req.body.email?.trim() || '',
        phone: req.body.phone?.trim() || '',
        address: req.body.address?.trim() || '',
        contactMethod: req.body.contactMethod?.trim() || '',
        budget: req.body.budget?.trim() || '',
        hearAbout: req.body.hearAbout?.trim() || '',
        ideas: req.body.ideas?.trim() || null,
        photoUrl: req.file ? `/uploads/${req.file.filename}` : null
      };

      // Validate against schema
      const validatedData = insertQuoteRequestSchema.parse(quoteData);

      // Save to database
      const quoteRequest = await storage.createQuoteRequest(validatedData);

      // Initialize services
      let ghlService: GoHighLevelService | null = null;
      let emailService: EmailService | null = null;

      try {
        ghlService = new GoHighLevelService();
      } catch (error) {
        console.warn('[GHL] Service not available:', error);
      }

      try {
        emailService = new EmailService();
      } catch (error) {
        console.warn('[Email] Service not available:', error);
      }

      // Process GoHighLevel integration
      if (ghlService) {
        try {
          console.log('[GHL] Starting contact creation workflow...');
          
          // Parse name
          const nameParts = validatedData.name.split(' ');
          const firstName = nameParts[0];
          const lastName = nameParts.slice(1).join(' ') || firstName;

          // Parse address
          const addressParts = ghlService.parseAddress(validatedData.address);
          
          // Create contact data
          const contactData = {
            firstName,
            lastName,
            email: validatedData.email,
            phone: ghlService.normalizePhoneNumber(validatedData.phone),
            ...addressParts,
            locationId: process.env.GOHIGHLEVEL_LOCATION_ID!,
            timezone: 'America/Los_Angeles', // PDT timezone
            tags: ['Website Lead', 'Quote Request'],
            source: `Website - ${ghlService.formatHearAbout(validatedData.hearAbout)}`,
            // Skip custom fields for now - would need actual field IDs from GHL
            // customFields: {
            //   'Additional Info': ghlService.formatAdditionalInfo(validatedData)
            // }
          };

          // Create contact in GoHighLevel
          const contact = await ghlService.createContact(contactData);
          console.log('[GHL] Contact created successfully:', contact.contact?.id);

          // Upload photo if available
          if (req.file && contact.contact?.id) {
            try {
              const fileBuffer = await fs.readFile(req.file.path);
              await ghlService.uploadFile(contact.contact.id, {
                contactId: contact.contact.id,
                file: fileBuffer,
                filename: req.file.originalname || 'property-photo.jpg',
                contentType: req.file.mimetype || 'image/jpeg'
              });
              console.log('[GHL] Photo uploaded successfully');
            } catch (fileError) {
              console.error('[GHL] Photo upload failed:', fileError);
            }
          }

          // Create opportunity (skip for now until we get real pipeline/stage IDs)
          if (contact.contact?.id && process.env.GHL_PIPELINE_ID && process.env.GHL_STAGE_ID) {
            try {
              await ghlService.createOpportunity({
                title: `Christmas Lighting - ${validatedData.name}`,
                contactId: contact.contact.id,
                locationId: process.env.GOHIGHLEVEL_LOCATION_ID!,
                pipelineId: process.env.GHL_PIPELINE_ID,
                stageId: process.env.GHL_STAGE_ID,
                monetaryValue: ghlService.mapBudgetToValue(validatedData.budget)
              });
              console.log('[GHL] Opportunity created successfully');
            } catch (oppError) {
              console.error('[GHL] Opportunity creation failed:', oppError);
            }
          } else {
            console.log('[GHL] Skipping opportunity creation - pipeline/stage IDs not configured');
          }

        } catch (ghlError) {
          console.error('[GHL] Integration failed:', ghlError);
          // Don't fail the entire request if GHL fails
        }
      }

      // Send email notification
      if (emailService) {
        try {
          console.log('[Email] Sending quote notification...');
          
          const emailData = {
            name: validatedData.name,
            email: validatedData.email,
            phone: validatedData.phone,
            address: validatedData.address,
            contactMethod: validatedData.contactMethod,
            budget: validatedData.budget,
            hearAbout: validatedData.hearAbout,
            ideas: validatedData.ideas || undefined,
            photoUrl: validatedData.photoUrl || undefined,
            submissionId: quoteRequest.id,
            submittedAt: new Date().toLocaleString('en-US', { 
              timeZone: 'America/Los_Angeles',
              dateStyle: 'full',
              timeStyle: 'short'
            })
          };

          const emailSent = await emailService.sendQuoteNotification(emailData);
          if (emailSent) {
            console.log('[Email] Quote notification sent successfully');
          } else {
            console.error('[Email] Failed to send quote notification');
          }
        } catch (emailError) {
          console.error('[Email] Email service failed:', emailError);
          // Don't fail the entire request if email fails
        }
      }

      res.json({ 
        success: true, 
        message: 'Quote request submitted successfully!',
        id: quoteRequest.id 
      });
    } catch (error) {
      console.error('Error creating quote request:', error);
      
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: 'Please check your form data and try again', 
          errors: error.errors 
        });
      } else if ((error as any)?.code === 'LIMIT_UNEXPECTED_FILE' || (error as any)?.code === 'INVALID_FILE_TYPE' || (error as Error)?.message?.includes('Only image files')) {
        res.status(400).json({ 
          success: false, 
          message: 'Please upload only image files (JPEG, PNG, WebP, GIF)'
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: 'Unable to process your request. Please try again.' 
        });
      }
    }
  });

  // Enhanced login validation schema
  const loginSchema = insertUserSchema.extend({
    username: z.string().min(1, 'Username is required').max(50),
    password: z.string().min(1, 'Password is required')
  });

  // Enhanced setup validation schema  
  const setupSchema = insertUserSchema.extend({
    username: z.string().min(3, 'Username must be at least 3 characters').max(50),
    password: z.string().min(8, 'Password must be at least 8 characters')
      .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain uppercase, lowercase, and number')
  });

  // Admin Authentication Routes
  app.post('/api/admin/login', authRateLimit, async (req, res) => {
    try {
      // Validate input with Zod
      const validatedData = loginSchema.parse(req.body);
      const { username, password } = validatedData;

      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
      }

      const isValid = await bcrypt.compare(password, user.password);
      if (!isValid) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
      }

      // Regenerate session to prevent fixation attacks
      req.session.regenerate((err) => {
        if (err) {
          console.error('Session regeneration failed:', err);
          return res.status(500).json({ success: false, message: 'Login failed' });
        }
        
        req.session.userId = user.id;
        req.session.isAdmin = true;
        
        res.json({ success: true, message: 'Login successful' });
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          success: false, 
          message: 'Invalid input data',
          errors: error.errors 
        });
      }
      console.error('Login error:', error);
      res.status(500).json({ success: false, message: 'Internal server error' });
    }
  });

  app.post('/api/admin/logout', (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ success: false, message: 'Could not logout' });
      }
      res.json({ success: true, message: 'Logout successful' });
    });
  });

  app.get('/api/admin/check', (req, res) => {
    res.json({ 
      success: true, 
      isAuthenticated: !!req.session?.isAdmin 
    });
  });

  // Admin Quote Management Routes
  app.get('/api/admin/quotes', requireAuth, async (req, res) => {
    try {
      const quotes = await storage.getQuoteRequests();
      res.json({ success: true, data: quotes });
    } catch (error) {
      console.error('Error fetching quotes:', error);
      res.status(500).json({ success: false, message: 'Internal server error' });
    }
  });

  app.patch('/api/admin/quotes/:id/status', requireAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const { status, contacted, completed, notes } = req.body;
      
      // Validate input with Zod
      const updateSchema = z.object({
        status: z.enum(['new', 'contacted', 'scheduled', 'completed', 'cancelled']).optional(),
        contacted: z.boolean().optional(),
        completed: z.boolean().optional(),
        notes: z.string().optional()
      });
      
      const validatedUpdates = updateSchema.parse({ status, contacted, completed, notes });

      const updated = await storage.updateQuoteStatus(id, validatedUpdates);
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Quote not found' });
      }

      res.json({ success: true, data: updated });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ success: false, message: 'Invalid input data' });
      }
      console.error('Error updating quote status:', error);
      res.status(500).json({ success: false, message: 'Internal server error' });
    }
  });

  app.get('/api/admin/quotes/export', requireAuth, async (req, res) => {
    try {
      const quotes = await storage.getQuoteRequests();
      
      // Helper function to escape CSV values
      const escapeCsv = (value: string | null | undefined): string => {
        if (value === null || value === undefined) return '';
        const str = String(value);
        // Escape quotes by doubling them and wrap in quotes if contains comma, quote, or newline
        if (str.includes('"') || str.includes(',') || str.includes('\n') || str.includes('\r')) {
          return '"' + str.replace(/"/g, '""') + '"';
        }
        return str;
      };
      
      // Convert to CSV format with proper escaping
      const headers = ['ID', 'Name', 'Email', 'Phone', 'Address', 'Contact Method', 'Budget', 'How Heard', 'Ideas', 'Status', 'Contacted', 'Completed', 'Notes', 'Created At'];
      const csvContent = [
        headers.join(','),
        ...quotes.map(quote => [
          escapeCsv(quote.id),
          escapeCsv(quote.name),
          escapeCsv(quote.email),
          escapeCsv(quote.phone),
          escapeCsv(quote.address),
          escapeCsv(quote.contactMethod),
          escapeCsv(quote.budget),
          escapeCsv(quote.hearAbout),
          escapeCsv(quote.ideas),
          escapeCsv(quote.status || 'new'),
          escapeCsv(String(quote.contacted || false)),
          escapeCsv(String(quote.completed || false)),
          escapeCsv(quote.notes),
          escapeCsv(quote.createdAt.toISOString())
        ].join(','))
      ].join('\n');

      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename="quote-requests.csv"');
      res.send(csvContent);
    } catch (error) {
      console.error('Error exporting quotes:', error);
      res.status(500).json({ success: false, message: 'Internal server error' });
    }
  });

  // Admin Setup Route (for initial admin user creation only)
  app.post('/api/admin/setup', authRateLimit, async (req, res) => {
    try {
      // Check if any admin users already exist
      const existingAdmins = await storage.getAllUsers();
      if (existingAdmins.length > 0) {
        return res.status(403).json({ 
          success: false, 
          message: 'Admin setup is only available for initial configuration' 
        });
      }
      
      // Validate input with enhanced Zod schema
      const validatedData = setupSchema.parse(req.body);
      const { username, password } = validatedData;

      const hashedPassword = await bcrypt.hash(password, 12); // Increased salt rounds
      
      const user = await storage.createUser({ username, password: hashedPassword });
      
      // Auto-login after setup
      req.session.regenerate((err) => {
        if (err) {
          console.error('Session regeneration failed:', err);
          return res.json({ success: true, message: 'Admin user created successfully' });
        }
        
        req.session.userId = user.id;
        req.session.isAdmin = true;
        
        res.json({ success: true, message: 'Admin user created and logged in successfully' });
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          success: false, 
          message: 'Invalid input data',
          errors: error.errors 
        });
      }
      console.error('Setup error:', error);
      res.status(500).json({ success: false, message: 'Internal server error' });
    }
  });

  // Temporary test endpoint for GoHighLevel credentials
  app.get('/api/test-ghl', async (req, res) => {
    try {
      console.log('[TEST] Testing GoHighLevel connection...');
      
      // Initialize the service to check credentials
      const ghlService = new GoHighLevelService();
      
      // Test API connection by fetching location info
      const locationId = process.env.GOHIGHLEVEL_LOCATION_ID;
      if (!locationId) {
        return res.json({
          success: false,
          message: 'GOHIGHLEVEL_LOCATION_ID not set',
          hasApiKey: !!process.env.GOHIGHLEVEL_API_KEY,
          hasLocationId: false
        });
      }

      // Test the connection with a simple API call
      const testUrl = `https://services.leadconnectorhq.com/locations/${locationId}`;
      const testResponse = await fetch(testUrl, {
        headers: {
          'Authorization': `Bearer ${process.env.GOHIGHLEVEL_API_KEY}`,
          'Version': '2021-07-28',
          'Accept': 'application/json'
        }
      });

      if (!testResponse.ok) {
        return res.json({
          success: false,
          message: `GoHighLevel API test failed: ${testResponse.status} ${testResponse.statusText}`,
          hasApiKey: !!process.env.GOHIGHLEVEL_API_KEY,
          hasLocationId: true,
          apiResponse: await testResponse.text()
        });
      }

      const locationData = await testResponse.json();

      // Test fetching pipelines
      const pipelinesUrl = `https://services.leadconnectorhq.com/locations/${locationId}/pipelines`;
      const pipelinesResponse = await fetch(pipelinesUrl, {
        headers: {
          'Authorization': `Bearer ${process.env.GOHIGHLEVEL_API_KEY}`,
          'Version': '2021-07-28',
          'Accept': 'application/json'
        }
      });

      let pipelines = [];
      if (pipelinesResponse.ok) {
        const pipelinesData = await pipelinesResponse.json();
        pipelines = pipelinesData.pipelines || [];
      }

      const result = {
        success: true,
        message: 'GoHighLevel connection successful!',
        hasApiKey: true,
        hasLocationId: true,
        hasPipelineId: !!process.env.GHL_PIPELINE_ID,
        hasStageId: !!process.env.GHL_STAGE_ID,
        location: {
          id: locationData.location?.id,
          name: locationData.location?.name,
          businessName: locationData.location?.businessName
        },
        pipelines: pipelines.map((p: any) => ({
          id: p.id,
          name: p.name,
          stages: p.stages?.map((s: any) => ({ id: s.id, name: s.name })) || []
        }))
      };

      // Write results to file so we can read them
      const reportContent = `
🎉 GOHIGHLEVEL CONNECTION TEST RESULTS:
====================================
✅ Connection Status: ${result.success ? 'SUCCESS' : 'FAILED'}
🔑 API Key: ${result.hasApiKey ? 'CONFIGURED' : 'MISSING'}
📍 Location ID: ${result.hasLocationId ? 'CONFIGURED' : 'MISSING'}
🔄 Pipeline ID: ${result.hasPipelineId ? 'CONFIGURED' : 'MISSING'}
📋 Stage ID: ${result.hasStageId ? 'CONFIGURED' : 'MISSING'}

${result.location ? `🏢 LOCATION INFO:
   Business Name: ${result.location.businessName}
   Location Name: ${result.location.name}
   Location ID: ${result.location.id}
` : ''}
${result.pipelines && result.pipelines.length > 0 ? `📊 AVAILABLE PIPELINES:
${result.pipelines.map((pipeline: any, index: number) => `
   ${index + 1}. Pipeline: "${pipeline.name}"
      Pipeline ID: ${pipeline.id}
${pipeline.stages && pipeline.stages.length > 0 ? `      Stages:
${pipeline.stages.map((stage: any, stageIndex: number) => `         ${stageIndex + 1}. "${stage.name}" (ID: ${stage.id})`).join('\n')}` : ''}
`).join('')}` : ''}
====================================

Test completed at: ${new Date().toISOString()}
`;
      
      // Write to file
      await fs.writeFile('ghl-test-results.txt', reportContent.trim());
      console.log('[TEST] GoHighLevel test results written to ghl-test-results.txt');

      res.json(result);

    } catch (error) {
      console.error('[TEST] GoHighLevel test failed:', error);
      res.json({
        success: false,
        message: `Test failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
        hasApiKey: !!process.env.GOHIGHLEVEL_API_KEY,
        hasLocationId: !!process.env.GOHIGHLEVEL_LOCATION_ID
      });
    }
  });

  // Serve uploaded files
  app.use('/uploads', express.static('uploads'));

  const httpServer = createServer(app);

  return httpServer;
}
