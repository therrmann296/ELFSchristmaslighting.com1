// Using built-in fetch (Node.js 18+)

interface GHLContact {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address1?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  locationId: string;
  timezone: string;
  tags?: string[];
  customFields?: Record<string, any>;
  source?: string;
}

interface GHLOpportunity {
  title: string;
  contactId: string;
  locationId: string;
  pipelineId: string;
  stageId: string;
  monetaryValue?: number;
  assignedTo?: string;
}

interface GHLFileUpload {
  contactId: string;
  file: Buffer;
  filename: string;
  contentType: string;
}

export class GoHighLevelService {
  private apiKey: string;
  private locationId: string;
  private baseUrl = 'https://services.leadconnectorhq.com';

  constructor() {
    this.apiKey = process.env.GOHIGHLEVEL_API_KEY!;
    this.locationId = process.env.GOHIGHLEVEL_LOCATION_ID!;

    if (!this.apiKey || !this.locationId) {
      throw new Error('GoHighLevel API credentials not configured');
    }
  }

  private async makeRequest(endpoint: string, method: string = 'GET', data?: any) {
    const url = `${this.baseUrl}${endpoint}`;
    const headers = {
      'Authorization': `Bearer ${this.apiKey}`,
      'Content-Type': 'application/json',
      'Version': '2021-07-28',
      'Accept': 'application/json',
    };

    console.log(`[GHL API] ${method} ${endpoint}`);

    const response = await fetch(url, {
      method,
      headers,
      body: data ? JSON.stringify(data) : undefined,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[GHL API] Error ${response.status}:`, errorText);
      throw new Error(`GoHighLevel API error: ${response.status} - ${errorText}`);
    }

    return response.json();
  }

  async createContact(contactData: GHLContact): Promise<any> {
    const payload = {
      ...contactData,
      locationId: this.locationId,
    };

    console.log('[GHL API] Creating contact:', { email: payload.email, name: `${payload.firstName} ${payload.lastName}` });
    
    return this.makeRequest('/contacts/', 'POST', payload);
  }

  async updateContact(contactId: string, updates: Partial<GHLContact>): Promise<any> {
    console.log(`[GHL API] Updating contact ${contactId}:`, Object.keys(updates));
    
    return this.makeRequest(`/contacts/${contactId}`, 'PUT', updates);
  }

  async uploadFile(contactId: string, fileData: GHLFileUpload): Promise<any> {
    const formData = new FormData();
    formData.append('contactId', contactId);
    formData.append('file', new Blob([fileData.file], { type: fileData.contentType }), fileData.filename);

    const url = `${this.baseUrl}/medias/upload-file/`;
    const headers = {
      'Authorization': `Bearer ${this.apiKey}`,
      'Version': '2021-07-28',
      'Accept': 'application/json',
    };

    console.log(`[GHL API] Uploading file for contact ${contactId}:`, fileData.filename);

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[GHL API] File upload error ${response.status}:`, errorText);
      throw new Error(`GoHighLevel file upload error: ${response.status} - ${errorText}`);
    }

    return response.json();
  }

  async createOpportunity(opportunityData: GHLOpportunity): Promise<any> {
    const payload = {
      ...opportunityData,
      locationId: this.locationId,
    };

    console.log('[GHL API] Creating opportunity:', { title: payload.title, contactId: payload.contactId });
    
    return this.makeRequest('/opportunities/', 'POST', payload);
  }

  // Helper methods for data transformation
  parseAddress(address: string) {
    // Basic address parsing for Seattle area
    const parts = address.split(',').map(p => p.trim());
    
    if (parts.length >= 3) {
      const [address1, city, stateZip] = parts;
      const stateZipMatch = stateZip.match(/([A-Z]{2})\s*(\d{5}(-\d{4})?)?/);
      
      return {
        address1,
        city,
        state: stateZipMatch?.[1] || 'WA',
        postalCode: stateZipMatch?.[2] || '',
      };
    }
    
    return {
      address1: address,
      city: 'Seattle',
      state: 'WA',
      postalCode: '',
    };
  }

  mapBudgetToValue(budget: string): number {
    const budgetMap: Record<string, number> = {
      '1250-1700': 1475,  // Middle of range
      '1700-2500': 2100,  // Middle of range
      '2500-3000': 2750,  // Middle of range
      '3000+': 4000,      // Conservative estimate for 3000+
    };
    
    return budgetMap[budget] || 2000; // Default fallback
  }

  normalizePhoneNumber(phone: string): string {
    // Remove all non-digits
    const digits = phone.replace(/\D/g, '');
    
    // Add +1 if it's a 10-digit US number
    if (digits.length === 10) {
      return `+1${digits}`;
    }
    
    // Add + if it starts with country code
    if (digits.length === 11 && digits.startsWith('1')) {
      return `+${digits}`;
    }
    
    return phone; // Return original if we can't parse it
  }

  formatAdditionalInfo(formData: any): string {
    const sections = [];
    
    if (formData.ideas) {
      sections.push(`Vision/Preferences: ${formData.ideas}`);
    }
    
    sections.push(`Preferred Contact: ${formData.contactMethod}`);
    sections.push(`How They Heard About Us: ${formData.hearAbout}`);
    sections.push(`Budget Range: $${formData.budget.replace('-', ' - ')}`);
    sections.push(`Property Address: ${formData.address}`);
    
    return sections.join('\n\n');
  }

  formatHearAbout(source: string): string {
    const sourceLabels: Record<string, string> = {
      'rock-flyer': 'Rock Flyer',
      'yard-sign': 'Yard Sign', 
      'referral': 'Referral',
      'google': 'Google Search',
      'facebook': 'Facebook',
      'other': 'Other'
    };
    return sourceLabels[source] || source;
  }
}