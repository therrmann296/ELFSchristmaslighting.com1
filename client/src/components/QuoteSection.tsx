import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

interface QuoteSectionProps {
  className?: string;
}

export default function QuoteSection({ className = "" }: QuoteSectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    contactMethod: "",
    budget: "",
    hearAbout: "",
    photo: null as File | null,
    ideas: ""
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Validate all required fields
      if (!formData.name || !formData.email || !formData.phone || !formData.address || 
          !formData.contactMethod || !formData.budget || !formData.hearAbout) {
        toast({
          title: "Missing Information",
          description: "Please fill in all required fields.",
          variant: "destructive"
        });
        setIsSubmitting(false);
        return;
      }
      
      // Create FormData for file upload
      const submitData = new FormData();
      submitData.append('name', formData.name);
      submitData.append('email', formData.email);
      submitData.append('phone', formData.phone);
      submitData.append('address', formData.address);
      submitData.append('contactMethod', formData.contactMethod);
      submitData.append('budget', formData.budget);
      submitData.append('hearAbout', formData.hearAbout);
      if (formData.ideas) submitData.append('ideas', formData.ideas);
      if (formData.photo) submitData.append('photo', formData.photo);
      
      // Submit to API
      const response = await fetch('/api/quote-request', {
        method: 'POST',
        body: submitData
      });
      
      const result = await response.json();
      
      if (result.success) {
        toast({
          title: "Quote Request Submitted!",
          description: "Thank you! We'll be in touch with your custom quote and mockup within 24 hours.",
        });
        
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          address: "",
          contactMethod: "",
          budget: "",
          hearAbout: "",
          photo: null,
          ideas: ""
        });
        
        // Reset file input
        const fileInput = document.getElementById('photo') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
        
      } else {
        toast({
          title: "Submission Failed",
          description: result.message || "There was an error submitting your request. Please try again.",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Error submitting quote request:', error);
      toast({
        title: "Network Error",
        description: "Unable to submit your request. Please check your connection and try again.",
        variant: "destructive"
      });
    }
    
    setIsSubmitting(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({ ...prev, photo: file }));
  };

  return (
    <section id="quote" className={`py-20 md:py-24 bg-background ${className}`}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Begin Your Holiday Transformation
          </h2>
          <p className="text-muted-foreground font-bold text-center">We hate filling out long forms too, but this gives us the best opportunity to help create your most memorable Christmas yet!</p>
        </div>
        
        <Card className="shadow-xl">
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="Your full name"
                      required
                      data-testid="input-name"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="(425) 555-0123"
                      required
                      data-testid="input-phone"
                    />
                  </div>

                  <div>
                    <Label htmlFor="address">Property Address *</Label>
                    <Input
                      id="address"
                      type="text"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      placeholder="123 Main St, Seattle, WA 98101"
                      required
                      data-testid="input-address"
                    />
                  </div>

                  <div>
                    <Label htmlFor="hearAbout">How did you hear about us? *</Label>
                    <Select value={formData.hearAbout} onValueChange={(value) => handleInputChange('hearAbout', value)} required>
                      <SelectTrigger data-testid="select-hear-about">
                        <SelectValue placeholder="Select source" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="rock-flyer">Rock Flyer</SelectItem>
                        <SelectItem value="yard-sign">Yard Sign</SelectItem>
                        <SelectItem value="referral">Family/Friend</SelectItem>
                        <SelectItem value="google">Google Search</SelectItem>
                        <SelectItem value="facebook">Facebook</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="photo">Upload a Photo of Your House (optional)</Label>
                    <Input
                      id="photo"
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      data-testid="input-photo"
                    />
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="your@email.com"
                      required
                      data-testid="input-email"
                    />
                  </div>

                  <div>
                    <Label htmlFor="contactMethod">Preferred Contact Method *</Label>
                    <Select value={formData.contactMethod} onValueChange={(value) => handleInputChange('contactMethod', value)} required>
                      <SelectTrigger data-testid="select-contact-method">
                        <SelectValue placeholder="How should we contact you?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="text">Text Message</SelectItem>
                        <SelectItem value="email">Email</SelectItem>
                        <SelectItem value="phone">Phone</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="budget">Project Budget *</Label>
                    <Select value={formData.budget} onValueChange={(value) => handleInputChange('budget', value)} required>
                      <SelectTrigger data-testid="select-budget">
                        <SelectValue placeholder="Our packages start at $1000" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1000-2000">$1,000 - $2,000</SelectItem>
                        <SelectItem value="2000-3000">$2,000 - $3,000</SelectItem>
                        <SelectItem value="3000-5000">$3,000 - $5,000</SelectItem>
                        <SelectItem value="5000+">$5,000+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="ideas">Ideas & Preferences (Optional)</Label>
                    <Textarea
                      id="ideas"
                      rows={8}
                      value={formData.ideas}
                      onChange={(e) => handleInputChange('ideas', e.target.value)}
                      placeholder="Let us design the entire display for you or tell us about any specific ideas you have already. We would LOVE to incorporate any preferences you may have or create something completely custom.

Reference gallery for inspiration:
• Roof lighting - gutter lining, ridge lining, dormer lining and more
• Ground stake lighting - great for highlighting a walkway
• Garland - great for columns and over walkways
• Wreaths/ribbons - great for doors, windows, peaks
• Tree wrapping"
                      data-testid="textarea-ideas"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">What happens next?</strong> Once you submit this form, our design team will create a personalized proposal featuring a digital rendering of your illuminated home. You'll receive this within 24 hours, with absolutely no obligation to proceed. We believe you'll love what you see.
                </p>
              </div>
              
              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-4 text-base md:py-5 md:text-lg"
                data-testid="button-submit-quote"
              >
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}