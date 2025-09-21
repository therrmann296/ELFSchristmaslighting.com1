import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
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
    services: [] as string[],
    photo: null as File | null,
    ideas: ""
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    //todo: remove mock functionality
    console.log('Quote form submitted:', formData);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    alert('Thank you! We\'ll be in touch with your custom quote and mockup within 24 hours.');
    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
      contactMethod: "",
      budget: "",
      hearAbout: "",
      services: [],
      photo: null,
      ideas: ""
    });
    
    setIsSubmitting(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleServiceToggle = (service: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      services: checked 
        ? [...prev.services, service]
        : prev.services.filter(s => s !== service)
    }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({ ...prev, photo: file }));
  };

  return (
    <section id="quote" className={`py-16 bg-background ${className}`}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">
            Get Your Free Quote
          </h2>
          <p className="text-muted-foreground">
            We hate filling out forms too but this form will help us create the best display options for you
          </p>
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
                    <Label htmlFor="hearAbout">How did you hear about us?</Label>
                    <Select onValueChange={(value) => handleInputChange('hearAbout', value)}>
                      <SelectTrigger data-testid="select-hear-about">
                        <SelectValue placeholder="Select source" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="google">Google Search</SelectItem>
                        <SelectItem value="facebook">Facebook</SelectItem>
                        <SelectItem value="referral">Friend/Family Referral</SelectItem>
                        <SelectItem value="nextdoor">Nextdoor</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-base font-medium">Services Interested In</Label>
                    <p className="text-sm text-muted-foreground mb-3">
                      We specialize in trees, rooflines, wreaths, and garland
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { id: 'trees', label: 'Trees' },
                        { id: 'rooflines', label: 'Rooflines' },
                        { id: 'wreaths', label: 'Wreaths' },
                        { id: 'garland', label: 'Garland' }
                      ].map((service) => (
                        <div key={service.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={service.id}
                            checked={formData.services.includes(service.id)}
                            onCheckedChange={(checked) => handleServiceToggle(service.id, !!checked)}
                            data-testid={`checkbox-${service.id}`}
                          />
                          <Label
                            htmlFor={service.id}
                            className="text-sm font-normal cursor-pointer"
                          >
                            {service.label}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="photo">Upload a Photo of Your House</Label>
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
                    <Label htmlFor="contactMethod">Preferred Contact Method</Label>
                    <Select onValueChange={(value) => handleInputChange('contactMethod', value)}>
                      <SelectTrigger data-testid="select-contact-method">
                        <SelectValue placeholder="How should we contact you?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="phone">Phone</SelectItem>
                        <SelectItem value="email">Email</SelectItem>
                        <SelectItem value="text">Text Message</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="budget">Project Budget</Label>
                    <Select onValueChange={(value) => handleInputChange('budget', value)}>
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
                      placeholder="Tell us about any specific ideas you have, or let us design the entire display for you! We can incorporate any preferences or create something completely custom."
                      data-testid="textarea-ideas"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">What happens next?</strong> We'll provide a mockup for your house and can incorporate any ideas/preferences you may have, or we can design the entire display for you.
                </p>
              </div>
              
              <Button 
                type="submit" 
                size="lg"
                disabled={isSubmitting}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-3"
                data-testid="button-submit-quote"
              >
                {isSubmitting ? 'Submitting...' : 'Get My Free Custom Quote & Mockup'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}