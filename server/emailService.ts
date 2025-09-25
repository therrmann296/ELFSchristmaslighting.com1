import sgMail from '@sendgrid/mail';

export interface EmailNotificationData {
  name: string;
  email: string;
  phone: string;
  address: string;
  contactMethod: string;
  budget: string;
  hearAbout: string;
  ideas?: string;
  photoUrl?: string;
  submissionId: string;
  submittedAt: string;
}

export class EmailService {
  constructor() {
    const apiKey = process.env.SENDGRID_API_KEY;
    if (!apiKey) {
      throw new Error('SENDGRID_API_KEY environment variable is required');
    }
    sgMail.setApiKey(apiKey);
  }

  private formatBudgetRange(budget: string): string {
    const budgetLabels: Record<string, string> = {
      '1250-1700': '$1,250-1,700 Essential highlights',
      '1700-2500': '$1,700-2,500 Roofline & features', 
      '2500-3000': '$2,500-3,000 Complete transformation',
      '3000+': '$3,000+ Premium estate package'
    };
    return budgetLabels[budget] || budget;
  }

  private formatContactMethod(method: string): string {
    const methodLabels: Record<string, string> = {
      'phone': 'Phone Call',
      'email': 'Email',
      'text': 'Text Message'
    };
    return methodLabels[method] || method;
  }

  private formatHearAbout(source: string): string {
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

  async sendQuoteNotification(data: EmailNotificationData): Promise<boolean> {
    try {
      const subject = `New Quote Request: ${data.name} - ${this.formatBudgetRange(data.budget)}`;
      
      const htmlContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #1a472a 0%, #2d5a3d 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0; font-size: 24px;">🎄 New Quote Request</h1>
            <p style="margin: 8px 0 0 0; opacity: 0.9;">E.L.F. Christmas Lighting</p>
          </div>
          
          <div style="background: white; padding: 30px; border-radius: 0 0 8px 8px; border: 1px solid #e1e1e1;">
            <div style="background: #f8fffe; padding: 20px; border-radius: 6px; margin-bottom: 25px; border-left: 4px solid #1a472a;">
              <h2 style="margin: 0 0 15px 0; color: #1a472a; font-size: 20px;">Customer Information</h2>
              <div style="display: grid; gap: 12px;">
                <div><strong style="color: #1a472a;">Name:</strong> ${data.name}</div>
                <div><strong style="color: #1a472a;">Email:</strong> <a href="mailto:${data.email}" style="color: #2563eb;">${data.email}</a></div>
                <div><strong style="color: #1a472a;">Phone:</strong> <a href="tel:${data.phone}" style="color: #2563eb;">${data.phone}</a></div>
                <div><strong style="color: #1a472a;">Address:</strong> ${data.address}</div>
              </div>
            </div>

            <div style="background: #f0f9ff; padding: 20px; border-radius: 6px; margin-bottom: 25px; border-left: 4px solid #0ea5e9;">
              <h2 style="margin: 0 0 15px 0; color: #0c4a6e; font-size: 20px;">Project Details</h2>
              <div style="display: grid; gap: 12px;">
                <div><strong style="color: #0c4a6e;">Budget Range:</strong> ${this.formatBudgetRange(data.budget)}</div>
                <div><strong style="color: #0c4a6e;">Preferred Contact:</strong> ${this.formatContactMethod(data.contactMethod)}</div>
                <div><strong style="color: #0c4a6e;">How They Heard About Us:</strong> ${this.formatHearAbout(data.hearAbout)}</div>
                ${data.ideas ? `<div><strong style="color: #0c4a6e;">Vision & Ideas:</strong><br><div style="background: white; padding: 12px; border-radius: 4px; margin-top: 8px; font-style: italic;">"${data.ideas}"</div></div>` : ''}
              </div>
            </div>

            ${data.photoUrl ? `
            <div style="background: #fefce8; padding: 20px; border-radius: 6px; margin-bottom: 25px; border-left: 4px solid #eab308;">
              <h2 style="margin: 0 0 15px 0; color: #a16207; font-size: 20px;">📸 Uploaded Photo</h2>
              <p style="margin: 0; color: #a16207;">Customer uploaded a photo of their property:</p>
              <p style="margin: 8px 0 0 0;"><strong>Photo URL:</strong> <a href="${data.photoUrl}" style="color: #2563eb;">${data.photoUrl}</a></p>
            </div>
            ` : ''}

            <div style="background: #f1f5f9; padding: 20px; border-radius: 6px; border-left: 4px solid #64748b;">
              <h2 style="margin: 0 0 15px 0; color: #475569; font-size: 18px;">Submission Details</h2>
              <div style="display: grid; gap: 8px; font-size: 14px; color: #64748b;">
                <div><strong>Submission ID:</strong> ${data.submissionId}</div>
                <div><strong>Submitted:</strong> ${data.submittedAt}</div>
              </div>
            </div>

            <div style="margin-top: 30px; padding-top: 20px; border-top: 2px solid #e1e1e1; text-align: center; color: #64748b;">
              <p style="margin: 0; font-size: 14px;">🎯 <strong>Next Steps:</strong> Contact the customer within 24 hours with a custom quote and mockup</p>
            </div>
          </div>
        </div>
      `;

      const textContent = `
🎄 NEW QUOTE REQUEST - E.L.F. Christmas Lighting

CUSTOMER INFORMATION:
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Address: ${data.address}

PROJECT DETAILS:
Budget Range: ${this.formatBudgetRange(data.budget)}
Preferred Contact: ${this.formatContactMethod(data.contactMethod)}
How They Heard About Us: ${this.formatHearAbout(data.hearAbout)}
${data.ideas ? `\nVision & Ideas: "${data.ideas}"` : ''}

${data.photoUrl ? `UPLOADED PHOTO: ${data.photoUrl}` : ''}

SUBMISSION DETAILS:
ID: ${data.submissionId}
Submitted: ${data.submittedAt}

🎯 Next Steps: Contact the customer within 24 hours with a custom quote and mockup.
      `;

      const msg = {
        to: 'leads@elfschristmaslighting.com',
        from: 'leads@elfschristmaslighting.com', // Using same email as recipient since it's likely verified
        subject,
        text: textContent,
        html: htmlContent,
      };

      console.log('[EmailService] Sending quote notification to leads@elfschristmaslighting.com');
      await sgMail.send(msg);
      console.log('[EmailService] Quote notification sent successfully');
      
      return true;
    } catch (error) {
      console.error('[EmailService] Failed to send quote notification:', error);
      return false;
    }
  }
}