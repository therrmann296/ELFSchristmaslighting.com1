import type { Express } from "express";
import express from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertQuoteRequestSchema, type InsertQuoteRequest } from "@shared/schema";
import { z } from "zod";
import multer from "multer";
import path from "path";
import fs from "fs/promises";

export async function registerRoutes(app: Express): Promise<Server> {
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

  // Get all quote requests (for admin use)
  app.get('/api/quote-requests', async (req, res) => {
    try {
      const requests = await storage.getQuoteRequests();
      res.json({ success: true, data: requests });
    } catch (error) {
      console.error('Error fetching quote requests:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Internal server error' 
      });
    }
  });

  // Serve uploaded files
  app.use('/uploads', express.static('uploads'));

  const httpServer = createServer(app);

  return httpServer;
}
