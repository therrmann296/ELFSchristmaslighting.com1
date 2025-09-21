import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

interface QuoteSectionProps {
  className?: string;
}

export default function QuoteSection({ className = "" }: QuoteSectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    budget: "",
    address: "",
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
      budget: "",
      address: "",
      ideas: ""
    });
    
    setIsSubmitting(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="quote" className={`py-16 bg-background ${className}`}>
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-8">
          Get Your Free Quote
        </h2>
        
        <Card className="shadow-xl">
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Name*</Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    required
                    data-testid="input-name"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email*</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                    data-testid="input-email"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Phone*</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    required
                    data-testid="input-phone"
                  />
                </div>
                <div>
                  <Label htmlFor="budget">Budget</Label>
                  <Select onValueChange={(value) => handleInputChange('budget', value)}>
                    <SelectTrigger data-testid="select-budget">
                      <SelectValue placeholder="Select budget range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1000">$1,000</SelectItem>
                      <SelectItem value="2000">$2,000</SelectItem>
                      <SelectItem value="3000+">$3,000+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <Label htmlFor="address">Address*</Label>
                <Input
                  id="address"
                  type="text"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  required
                  data-testid="input-address"
                />
              </div>
              
              <div>
                <Label htmlFor="ideas">Ideas & Preferences</Label>
                <Textarea
                  id="ideas"
                  rows={4}
                  value={formData.ideas}
                  onChange={(e) => handleInputChange('ideas', e.target.value)}
                  placeholder="Tell us about your vision, favorite colors, specific areas you'd like decorated, or any other preferences..."
                  data-testid="textarea-ideas"
                />
              </div>
              
              <Button 
                type="submit" 
                size="lg"
                disabled={isSubmitting}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                data-testid="button-submit-quote"
              >
                {isSubmitting ? 'Submitting...' : 'Get My Free Custom Quote & Mockup'}
              </Button>
            </form>
            
            <p className="mt-6 text-sm text-muted-foreground">
              <strong>What happens next?</strong> We'll provide a mockup for your house and can incorporate any ideas/preferences you may have, or we can design the entire display for you.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}