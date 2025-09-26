import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";
import { CheckCircle2 } from "lucide-react";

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
  const [stage1Complete, setStage1Complete] = useState(false);
  const { toast } = useToast();

  // Check if Stage 1 is complete
  useEffect(() => {
    const isComplete = formData.name && formData.email && formData.address && formData.budget;
    setStage1Complete(!!isComplete);
  }, [formData.name, formData.email, formData.address, formData.budget]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    console.log('[FORM] Submitting quote request with data:', {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      contactMethod: formData.contactMethod,
      budget: formData.budget,
      hearAbout: formData.hearAbout,
      hasPhoto: !!formData.photo
    });
    
    try {
      // Validate all required fields
      if (!formData.name || !formData.email || !formData.phone || !formData.address || 
          !formData.contactMethod || !formData.budget || !formData.hearAbout) {
        console.log('[FORM] Validation failed - missing fields:', {
          name: !formData.name,
          email: !formData.email,
          phone: !formData.phone,
          address: !formData.address,
          contactMethod: !formData.contactMethod,
          budget: !formData.budget,
          hearAbout: !formData.hearAbout
        });
        toast({
          title: "Missing Information",
          description: "Please fill in all required fields.",
          variant: "destructive"
        });
        setIsSubmitting(false);
        return;
      }
      
      console.log('[FORM] Validation passed, submitting to API...');
      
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
      console.log('[FORM] Making API request to /api/quote-request...');
      const response = await fetch('/api/quote-request', {
        method: 'POST',
        body: submitData
      });
      
      console.log('[FORM] API response status:', response.status);
      const result = await response.json();
      console.log('[FORM] API response data:', result);
      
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

  // Budget options with radio card design - values match backend schema
  const budgetOptions = [
    { value: "1250-1700", title: "$1,250-1,700", subtitle: "Essential highlights" },
    { value: "1700-2500", title: "$1,700-2,500", subtitle: "Roofline & features" },
    { value: "2500-3000", title: "$2,500-3,000", subtitle: "Complete transformation" },
    { value: "3000+", title: "$3,000+", subtitle: "Premium estate package" }
  ];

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
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Stage 1: Quick Qualification */}
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-foreground mb-2">Quick Qualification</h3>
                  <p className="text-sm text-muted-foreground">Just a few basics to get started</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

                {/* Budget Selection - Radio Cards */}
                <div className="space-y-4">
                  <Label className="text-base font-medium">Budget Range *</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {budgetOptions.map((option) => (
                      <div
                        key={option.value}
                        className={`relative p-4 border-2 rounded-lg cursor-pointer transition-all hover-elevate ${
                          formData.budget === option.value
                            ? 'border-primary bg-primary/5 shadow-md'
                            : 'border-input hover:border-primary/50'
                        }`}
                        onClick={() => handleInputChange('budget', option.value)}
                        data-testid={`budget-option-${option.value}`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                            formData.budget === option.value
                              ? 'border-primary bg-primary'
                              : 'border-input'
                          }`}>
                            {formData.budget === option.value && (
                              <div className="w-2 h-2 rounded-full bg-white"></div>
                            )}
                          </div>
                          <div>
                            <div className="font-semibold text-foreground">{option.title}</div>
                            <div className="text-sm text-muted-foreground">{option.subtitle}</div>
                          </div>
                        </div>
                        <input
                          type="radio"
                          name="budget"
                          value={option.value}
                          checked={formData.budget === option.value}
                          onChange={(e) => handleInputChange('budget', e.target.value)}
                          className="sr-only"
                        />
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">*Our $1250 minimum allows us to maintain truly premium standards</p>
                </div>
              </div>

              {/* Stage 2: Perfect Your Vision - Only shown when Stage 1 is complete */}
              {stage1Complete && (
                <div className="space-y-6 transition-all duration-500 ease-in-out">
                  <div className="border-t pt-8">
                    <div className="text-center mb-6">
                      <div className="flex items-center justify-center mb-2">
                        <CheckCircle2 className="w-6 h-6 text-green-600 mr-2" />
                        <h3 className="text-xl font-semibold text-foreground">Perfect Your Vision</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">Keep going, just one more step!</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                        <Label htmlFor="contactMethod">Best way to contact you *</Label>
                        <Select value={formData.contactMethod} onValueChange={(value) => handleInputChange('contactMethod', value)} required>
                          <SelectTrigger data-testid="select-contact-method">
                            <SelectValue placeholder="How should we contact you?" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="text">Text message</SelectItem>
                            <SelectItem value="email">Email</SelectItem>
                            <SelectItem value="phone">Phone</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="ideas">Vision/preferences (Optional)</Label>
                      <Textarea
                        id="ideas"
                        rows={6}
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

                    <div>
                      <Label htmlFor="photo">Upload a Photo of Your Home (Optional - Recommended)</Label>
                      <Input
                        id="photo"
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        data-testid="input-photo"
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
                  </div>
                </div>
              )}

              {/* Trust element and submit - only shown when Stage 1 is complete */}
              {stage1Complete && (
                <>
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      <strong className="text-foreground">What happens next?</strong> Once you submit this form, our design team will create a personalized proposal featuring a digital rendering of your illuminated home. You'll receive this within 24 hours, with absolutely no obligation to proceed. We believe you'll love what you see.
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="bg-primary text-primary-foreground hover-elevate active-elevate-2 py-5 text-lg md:py-4 md:text-lg font-semibold w-full md:w-auto md:px-10 shadow-lg transition-all duration-200 transform hover:scale-[1.02] border border-primary-border"
                      data-testid="button-submit-quote"
                    >
                      {isSubmitting ? 'Submitting...' : 'Get My Custom Quote'}
                    </Button>
                    <p className="text-xs text-muted-foreground mt-2">30 second form • No Obligations</p>
                  </div>
                </>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}