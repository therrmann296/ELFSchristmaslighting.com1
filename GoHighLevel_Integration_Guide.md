# GoHighLevel CRM Integration Guide
## E.L.F. Christmas Lighting - Two-Stage Progressive Quote Form

### Overview
This document outlines the data structure and integration points for connecting the E.L.F. Christmas Lighting two-stage progressive quote form to GoHighLevel CRM via webhook integration.

### Form Data Structure

#### Current Form Fields

**Stage 1 - Quick Qualification:**
- `name` (string, required) - Customer full name
- `email` (string, required) - Customer email address 
- `address` (string, required) - Property address for service
- `budget` (enum, required) - Budget range selection

**Stage 2 - Perfect Your Vision:**
- `phone` (string, required) - Customer phone number
- `contactMethod` (enum, required) - Preferred contact method
- `ideas` (string, optional) - Vision and preferences
- `photo` (file, optional) - Photo upload of home
- `hearAbout` (enum, required) - How customer heard about service

#### Data Schema Details

```typescript
interface QuoteFormData {
  // Stage 1 Fields
  name: string;           // e.g., "John Smith"
  email: string;          // e.g., "john@example.com"
  address: string;        // e.g., "123 Main St, Seattle, WA 98101"
  budget: "1000-2000" | "2000-3000" | "3000-5000" | "5000+";
  
  // Stage 2 Fields  
  phone: string;          // e.g., "+14255551234"
  contactMethod: "text" | "email" | "phone";
  ideas?: string;         // Optional customer preferences
  photoUrl?: string;      // Optional uploaded photo URL
  hearAbout: "rock-flyer" | "yard-sign" | "referral" | "google" | "facebook" | "other";
}
```

#### Budget Range Mapping
The form displays user-friendly labels but sends standardized values:

| Display Label | Backend Value | Customer Expectation |
|--------------|---------------|---------------------|
| $1,250-1,500 Essential highlights | "1000-2000" | Basic lighting package |
| $1,500-2,000 Roofline & features | "2000-3000" | Mid-tier package |
| $2,000-2,500 Complete transformation | "3000-5000" | Premium package |
| $2,500+ Premium estate package | "5000+" | Luxury package |

### Current Backend Integration

#### API Endpoint
- **URL:** `POST /api/quote-request`
- **Content-Type:** `multipart/form-data` (supports file upload)
- **Authentication:** None (public endpoint)

#### Current Data Flow
1. Form submission creates FormData with all fields
2. Backend validates against Zod schema
3. Data validated and stored via current storage implementation
4. Success response with quote request ID

#### Data Storage
The application uses Drizzle ORM with Zod validation for data handling. Storage implementation (in-memory vs database) is an implementation detail that doesn't affect the GoHighLevel integration. The form data is validated against the `insertQuoteRequestSchema` before being passed to the integration functions.

### GoHighLevel Integration Approaches

#### Choose Your Integration Method

**Option A: Inbound Webhook + GHL Workflow (Recommended for Simplicity)**
- Send custom payload to GHL webhook URL
- Use GHL Workflow builder to map fields and create records
- No API keys needed, easier setup

**Option B: Direct LeadConnector API (More Control)**
- Call GHL API endpoints directly
- Requires API credentials and specific IDs
- More complex but offers full control

---

### Option A: Inbound Webhook Integration

#### 1. Webhook Payload Structure
Send this custom payload to your GHL inbound webhook URL:

```json
{
  "lead_source": "website_two_stage_form",
  "qualification_level": "stage_2_complete",
  "customer": {
    "name": "John Smith",
    "email": "john@example.com", 
    "phone": "+14255551234",
    "full_address": "123 Main St, Seattle, WA 98101"
  },
  "project": {
    "budget_range": "2000-3000",
    "budget_display": "$1,500-2,000 Roofline & features",
    "estimated_value": 2500,
    "contact_preference": "text",
    "ideas": "Customer preferences text...",
    "photo_uploaded": true,
    "photo_url": "https://elfschristmaslighting.com/uploads/photo-123.jpg"
  },
  "marketing": {
    "heard_about": "google",
    "form_completion_time": "2024-12-25T10:30:00Z"
  }
}
```

#### 2. GHL Workflow Setup Steps
1. Create new Workflow triggered by "Webhook Received"
2. Add Formatter steps for data parsing:
   - **Name Split Formatter:** Extract first/last name from `customer.name` (split on first space)
   - **Address Split Formatter:** Parse `customer.full_address` into address1, city, state, zip components
3. Set up field mappings in Workflow builder:
   - First name from formatter → Contact First Name  
   - Last name from formatter → Contact Last Name
   - `customer.email` → Contact Email
   - `customer.phone` → Contact Phone
   - Parsed address components → Contact Address fields (or single Address field if preferred)
   - `project.budget_range` → Custom Field "Budget Range"
   - `project.contact_preference` → Custom Field "Contact Preference"
   - `marketing.heard_about` → Lead Source
4. Add actions:
   - Create/Update Contact
   - Create Opportunity (configure pipeline and initial stage in this action, not via payload)
   - Add tags based on budget tier
   
**Important:** In the "Create Opportunity" action, you must select the target pipeline and initial stage from dropdowns within the GHL Workflow builder. The payload does not control pipeline/stage assignment.

**Address Handling Note:** You can either use GHL's single "Address" field (maps `customer.full_address` directly) or split into separate fields using a Formatter step. For better data quality, splitting is recommended.

#### 3. No Authentication Headers
```typescript
// Correct for inbound webhooks - NO auth headers
await fetch(process.env.GHL_INBOUND_WEBHOOK_URL, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(payload)
});
```

**Note:** The GHL_INBOUND_WEBHOOK_URL should be the URL provided by GoHighLevel when you create an inbound webhook trigger in your Workflow. It will look like: `https://services.leadconnectorhq.com/hooks/workflow/[your-webhook-id]`

---

### Option B: Direct API Integration

#### 1. Required Environment Variables
```env
GHL_API_KEY=your_api_key_here
GHL_LOCATION_ID=location_uuid
GHL_PIPELINE_ID=pipeline_uuid
GHL_STAGE_ID=stage_uuid_for_new_leads
```

#### 2. API Endpoint Structure
```typescript
// Create/Update Contact
const contactResponse = await fetch(`https://services.leadconnectorhq.com/contacts/`, {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${process.env.GHL_API_KEY}`,
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'Version': '2021-07-28'
  },
  body: JSON.stringify({
    locationId: process.env.GHL_LOCATION_ID,
    firstName: firstName,
    lastName: lastName,
    email: email,
    phone: normalizePhoneNumber(phone),
    address1: address1,
    city: city,
    state: state,
    postalCode: postalCode,
    customFields: [
      { id: "custom_field_id_1", value: budgetRange },
      { id: "custom_field_id_2", value: contactPreference }
    ]
  })
});

if (!contactResponse.ok) {
  throw new Error(`Contact creation failed: ${contactResponse.status}`);
}

const contactData = await contactResponse.json();

// Defensive extraction of contact ID
const contactId = contactData?.contact?.id;
if (!contactId) {
  throw new Error('Failed to extract contact ID from response');
}

// Create Opportunity
const opportunityResponse = await fetch(`https://services.leadconnectorhq.com/opportunities/`, {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${process.env.GHL_API_KEY}`,
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'Version': '2021-07-28'
  },
  body: JSON.stringify({
    locationId: process.env.GHL_LOCATION_ID,
    pipelineId: process.env.GHL_PIPELINE_ID,
    stageId: process.env.GHL_STAGE_ID,
    contactId: contactId,
    name: `Christmas Lighting - ${firstName} ${lastName}`,
    value: estimatedValue
  })
});

if (!opportunityResponse.ok) {
  throw new Error(`Opportunity creation failed: ${opportunityResponse.status}`);
}
```

### Data Transformation Utilities

#### Address Parser
```typescript
function parseAddress(fullAddress: string) {
  // Basic parser - enhance as needed
  const parts = fullAddress.split(',').map(p => p.trim());
  
  if (parts.length >= 3) {
    const [address1, city, stateZip] = parts;
    const stateZipMatch = stateZip.match(/^([A-Z]{2})\s+(\d{5}(-\d{4})?)$/);
    
    return {
      address1,
      city,
      state: stateZipMatch?.[1] || '',
      postalCode: stateZipMatch?.[2] || ''
    };
  }
  
  // Fallback for incomplete addresses
  return {
    address1: parts[0] || fullAddress,
    city: parts[1] || '',
    state: '',
    postalCode: ''
  };
}
```

#### Budget to Value Mapping
```typescript
function mapBudgetToValue(budgetRange: string): number {
  const budgetMap = {
    "1000-2000": 1500,   // Midpoint
    "2000-3000": 2500,   // Midpoint  
    "3000-5000": 4000,   // Midpoint
    "5000+": 7500        // Conservative estimate
  };
  
  return budgetMap[budgetRange as keyof typeof budgetMap] || 2000;
}
```

#### Photo URL Builder
```typescript
function buildAbsolutePhotoUrl(relativePath: string, req: Request): string {
  if (!relativePath) return '';
  
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  return `${baseUrl}${relativePath}`;
}
```

#### Phone Normalization
```typescript
function normalizePhoneNumber(phone: string): string {
  // Remove all non-digit characters
  const digits = phone.replace(/\D/g, '');
  
  // Handle US/Canada numbers
  if (digits.length === 10) {
    return `+1${digits}`; // Convert to E.164
  } else if (digits.length === 11 && digits.startsWith('1')) {
    return `+${digits}`; // Already has country code
  } else if (phone.startsWith('+')) {
    return phone; // Already formatted
  }
  
  // Fallback - return as-is if we can't parse
  return phone;
}
```

### Implementation Examples

#### Option A: Inbound Webhook Implementation
```typescript
// Add to existing quote request handler
app.post('/api/quote-request', upload.single('photo'), async (req, res) => {
  try {
    // Existing validation and database save...
    const validatedData = insertQuoteRequestSchema.parse(quoteData);
    const quoteRequest = await storage.createQuoteRequest(validatedData);
    
    // New: Send to GoHighLevel via inbound webhook
    await sendToGoHighLevelWebhook(validatedData, req);
    
    res.json({ success: true, message: 'Quote request submitted!' });
  } catch (error) {
    // Error handling (continue even if GHL fails)
    console.error('GHL webhook error:', error);
    res.json({ success: true, message: 'Quote request submitted!' });
  }
});

async function sendToGoHighLevelWebhook(quoteData: any, req: Request) {
  const addressParts = parseAddress(quoteData.address);
  const estimatedValue = mapBudgetToValue(quoteData.budget);
  const absolutePhotoUrl = quoteData.photoUrl ? 
    buildAbsolutePhotoUrl(quoteData.photoUrl, req) : null;

  const nameParts = quoteData.name.split(' ');
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ') || '';

  const payload = {
    lead_source: "website_two_stage_form",
    qualification_level: "stage_2_complete",
    customer: {
      name: quoteData.name,
      first_name: firstName,
      last_name: lastName,
      email: quoteData.email,
      phone: normalizePhoneNumber(quoteData.phone),
      full_address: quoteData.address
    },
    project: {
      budget_range: quoteData.budget,
      budget_display: getBudgetDisplay(quoteData.budget),
      estimated_value: estimatedValue,
      contact_preference: quoteData.contactMethod,
      ideas: quoteData.ideas || '',
      photo_uploaded: !!absolutePhotoUrl,
      photo_url: absolutePhotoUrl
    },
    marketing: {
      heard_about: quoteData.hearAbout,
      form_completion_time: new Date().toISOString()
    }
  };

  // No auth headers for inbound webhook
  await fetch(process.env.GHL_INBOUND_WEBHOOK_URL!, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });
}

function getBudgetDisplay(budgetRange: string): string {
  const displayMap = {
    "1000-2000": "$1,250-1,500 Essential highlights",
    "2000-3000": "$1,500-2,000 Roofline & features", 
    "3000-5000": "$2,000-2,500 Complete transformation",
    "5000+": "$2,500+ Premium estate package"
  };
  return displayMap[budgetRange as keyof typeof displayMap] || budgetRange;
}
```

#### Option B: Direct API Implementation
```typescript
async function sendToGoHighLevelAPI(quoteData: any, req: Request) {
  const addressParts = parseAddress(quoteData.address);
  const nameParts = quoteData.name.split(' ');
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ') || '';
  
  // Create/Update Contact
  const contactPayload = {
    locationId: process.env.GHL_LOCATION_ID!,
    firstName,
    lastName,
    email: quoteData.email,
    phone: normalizePhoneNumber(quoteData.phone),
    address1: addressParts.address1,
    city: addressParts.city,
    state: addressParts.state,
    postalCode: addressParts.postalCode,
    customFields: [
      { id: process.env.GHL_BUDGET_FIELD_ID!, value: quoteData.budget },
      { id: process.env.GHL_CONTACT_PREF_FIELD_ID!, value: quoteData.contactMethod },
      { id: process.env.GHL_HEARD_ABOUT_FIELD_ID!, value: quoteData.hearAbout }
    ]
  };

  const contactResponse = await fetch('https://services.leadconnectorhq.com/contacts/', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.GHL_API_KEY}`,
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Version': '2021-07-28'
    },
    body: JSON.stringify(contactPayload)
  });

  if (!contactResponse.ok) {
    throw new Error(`Contact creation failed: ${contactResponse.status}`);
  }

  const contactData = await contactResponse.json();
  
  // Defensive extraction of contact ID
  const contactId = contactData?.contact?.id;
  if (!contactId) {
    throw new Error('Failed to extract contact ID from response');
  }

  // Create Opportunity
  const opportunityPayload = {
    locationId: process.env.GHL_LOCATION_ID!,
    pipelineId: process.env.GHL_PIPELINE_ID!,
    stageId: process.env.GHL_STAGE_ID!,
    contactId: contactId,
    name: `Christmas Lighting - ${firstName} ${lastName}`,
    value: mapBudgetToValue(quoteData.budget)
  };

  const opportunityResponse = await fetch('https://services.leadconnectorhq.com/opportunities/', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.GHL_API_KEY}`,
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Version': '2021-07-28'
    },
    body: JSON.stringify(opportunityPayload)
  });

  if (!opportunityResponse.ok) {
    throw new Error(`Opportunity creation failed: ${opportunityResponse.status}`);
  }
}
```

#### Environment Variables

**Option A (Webhook):**
```env
GHL_INBOUND_WEBHOOK_URL=https://services.leadconnectorhq.com/hooks/workflow/your-webhook-id-here
```

**Option B (API):**
```env
GHL_API_KEY=your_api_key_here
GHL_LOCATION_ID=location_uuid  
GHL_PIPELINE_ID=pipeline_uuid
GHL_STAGE_ID=stage_uuid_for_new_leads
GHL_BUDGET_FIELD_ID=custom_field_id_1
GHL_CONTACT_PREF_FIELD_ID=custom_field_id_2
GHL_HEARD_ABOUT_FIELD_ID=custom_field_id_3
```

### Lead Qualification Benefits

#### Progressive Disclosure Advantages
- **Higher Conversion:** Stage 1 captures basic info with lower friction
- **Better Qualification:** Budget selection upfront filters serious inquiries  
- **Enhanced Data Quality:** Stage 2 only shown to committed prospects
- **Improved Sales Process:** Sales team gets pre-qualified, budget-aware leads

#### GoHighLevel Workflow Recommendations
1. **Stage 1 Completion:** Trigger immediate follow-up sequence
2. **Budget-Based Routing:** Route leads to appropriate sales rep based on budget tier
3. **Contact Preference Automation:** Use preferred contact method for initial outreach
4. **Photo Upload Trigger:** Priority flag for leads who upload property photos

### Data Mapping Reference

| Form Field | GoHighLevel Field | Notes |
|------------|------------------|-------|
| name | firstName + lastName | Split on first space |
| email | email | Direct mapping |
| phone | phone | Ensure E.164 format |
| address | address1, city, state, postalCode | Parse address string |
| budget | customFields.budget_range | Map to pipeline value |
| contactMethod | customFields.contact_preference | Use for automation rules |
| ideas | customFields.project_ideas | Store as custom field |
| photoUrl | customFields.photo_url | Include in notes if uploaded |
| hearAbout | customFields.heard_about_source | Track marketing attribution |

### Enhanced Testing Checklist

#### Core Integration Tests
- [ ] **Webhook payload structure** - Verify JSON format matches expected schema
- [ ] **Contact creation** - Confirm new contacts appear in correct GHL location
- [ ] **Opportunity creation** - Verify opportunities are created with correct pipeline/stage
- [ ] **Custom fields mapping** - Check all custom fields populate correctly
- [ ] **Address parsing** - Test various address formats and edge cases
- [ ] **Budget value mapping** - Verify budget ranges map to correct opportunity values
- [ ] **Photo URL handling** - Test both with and without uploaded photos

#### Error Handling & Security Tests  
- [ ] **API rate limiting** - Verify behavior when hitting API limits
- [ ] **Retry logic** - Test exponential backoff on network failures
- [ ] **Idempotency** - Ensure duplicate submissions don't create duplicate records
- [ ] **PII logging** - Verify customer data is not exposed in logs
- [ ] **Timeout handling** - Test behavior with slow/hanging webhook responses
- [ ] **Phone number normalization** - Test various phone formats convert to E.164

#### End-to-End Validation
- [ ] **Complete form flow** - Stage 1 → Stage 2 → Submission → GHL record creation
- [ ] **Contact deduplication** - Test existing vs new contact handling
- [ ] **Pipeline progression** - Verify leads appear in correct sales stage
- [ ] **Tag application** - Check budget-based tags are applied correctly
- [ ] **Automation triggers** - Confirm workflows fire correctly in GHL
- [ ] **Multi-stage lead scoring** - Verify progressive qualification data is preserved

#### Monitoring & Debugging
- [ ] **Webhook delivery logs** - Set up monitoring for failed deliveries
- [ ] **Error alerting** - Configure alerts for integration failures  
- [ ] **Performance metrics** - Track submission to GHL creation time
- [ ] **Data quality checks** - Monitor for incomplete or malformed records

### Security & Privacy Considerations

#### Data Protection
- **No PII in logs** - Redact customer data from application logs
- **Photo URL security** - Generate signed URLs for uploaded photos if serving from cloud storage
- **Request validation** - Validate all incoming form data before sending to GHL
- **Error message sanitization** - Don't expose internal errors to frontend

#### Communication Security
- **HTTPS enforcement** - All webhook communications must use HTTPS
- **API key rotation** - Plan for periodic API key updates for Option B
- **Rate limiting** - Implement client-side rate limiting to prevent abuse
- **Retry exponential backoff** - Prevent overwhelming external services
- **Phone data validation** - Normalize phone numbers to E.164 format before sending

#### Production Considerations
```typescript
// Example secure implementation with timeout and PII protection
async function sendToGoHighLevelSecure(quoteData: any, req: Request) {
  try {
    // Redact PII from logs
    const logSafeData = {
      budget: quoteData.budget,
      contactMethod: quoteData.contactMethod,
      hasPhoto: !!quoteData.photoUrl,
      hearAbout: quoteData.hearAbout
    };
    console.log('Sending to GHL:', logSafeData);
    
    // Build payload (example for Option A)
    const payload = {
      lead_source: "website_two_stage_form",
      customer: {
        name: quoteData.name,
        email: quoteData.email,
        phone: normalizePhoneNumber(quoteData.phone),
        full_address: quoteData.address
      },
      project: {
        budget_range: quoteData.budget,
        estimated_value: mapBudgetToValue(quoteData.budget),
        contact_preference: quoteData.contactMethod
      }
    };
    
    // Implement timeout and retry
    const response = await fetch(process.env.GHL_INBOUND_WEBHOOK_URL!, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(5000) // 5 second timeout
    });
    
    if (!response.ok) {
      throw new Error(`GHL webhook failed: ${response.status}`);
    }
    
  } catch (error) {
    // Log error without PII
    console.error('GHL integration error:', error.message);
    // Don't fail the user's form submission - GHL failure shouldn't break UX
    // Re-throw only if you want to handle retry logic upstream
  }
}

---

**Integration Contact:** Development Team  
**Last Updated:** December 2024  
**Next Review:** After GoHighLevel setup completion