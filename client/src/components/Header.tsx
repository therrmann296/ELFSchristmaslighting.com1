import { Button } from "@/components/ui/button";
import { useState } from "react";
import elfIcon from "@assets/Elf - isolated -no background - Copy_1758438845495.png";

interface HeaderProps {
  className?: string;
}

export default function Header({ className = "" }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={`sticky top-0 z-50 bg-primary text-primary-foreground shadow-lg ${className}`}>
      <div className="container mx-auto px-6 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center">
              <img src={elfIcon} alt="E.L.F. Christmas Lighting logo" className="h-10 w-10 object-contain" />
            </div>
            <button 
              onClick={() => scrollToSection('top')}
              className="text-lg font-bold text-primary-foreground hover:opacity-90"
              data-testid="link-brand"
            >
              E.L.F. Christmas Lighting
            </button>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection('about')}
              className="text-primary-foreground/95 hover:text-primary-foreground hover:underline"
              data-testid="link-about"
            >About Us</button>
            <button 
              onClick={() => scrollToSection('process')}
              className="text-primary-foreground/95 hover:text-primary-foreground hover:underline"
              data-testid="link-process"
            >
              Our process
            </button>
            <button 
              onClick={() => scrollToSection('gallery')}
              className="text-primary-foreground/95 hover:text-primary-foreground hover:underline"
              data-testid="link-gallery"
            >
              Gallery
            </button>
            <button 
              onClick={() => scrollToSection('reviews')}
              className="text-primary-foreground/95 hover:text-primary-foreground hover:underline"
              data-testid="link-reviews"
            >
              Testimonials
            </button>
            <button 
              onClick={() => window.open('tel:14252246362')}
              className="text-primary-foreground/95 hover:text-primary-foreground"
              data-testid="button-phone"
            >
              📞 (425) 224-6362
            </button>
            <Button 
              onClick={() => scrollToSection('quote')}
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-4 py-2 text-sm md:px-6 md:py-3 md:text-base font-medium"
              data-testid="button-quote-header"
            >
              Request Your Quote
            </Button>
          </nav>
          
          <Button
            variant="ghost"
            size="sm"
            className={`md:hidden text-primary-foreground`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="button-menu-toggle"
          >
            ☰
          </Button>
        </div>
        
        {isMenuOpen && (
          <div className="absolute right-4 top-full mt-2 w-64 bg-primary border border-primary-foreground/20 rounded-lg shadow-xl z-50 md:hidden">
            <div className="py-2">
              <nav className="flex flex-col">
                <button 
                  onClick={() => scrollToSection('about')} 
                  className="text-left py-2 px-4 text-primary-foreground/95 hover:text-primary-foreground hover:bg-primary-foreground/10 transition-all duration-200"
                  data-testid="mobile-link-about"
                >
                  About Us
                </button>
                <button 
                  onClick={() => scrollToSection('process')} 
                  className="text-left py-2 px-4 text-primary-foreground/95 hover:text-primary-foreground hover:bg-primary-foreground/10 transition-all duration-200"
                  data-testid="mobile-link-process"
                >
                  Our process
                </button>
                <button 
                  onClick={() => scrollToSection('gallery')} 
                  className="text-left py-2 px-4 text-primary-foreground/95 hover:text-primary-foreground hover:bg-primary-foreground/10 transition-all duration-200"
                  data-testid="mobile-link-gallery"
                >
                  Gallery
                </button>
                <button 
                  onClick={() => scrollToSection('reviews')} 
                  className="text-left py-2 px-4 text-primary-foreground/95 hover:text-primary-foreground hover:bg-primary-foreground/10 transition-all duration-200"
                  data-testid="mobile-link-reviews"
                >
                  Testimonials
                </button>
                <button 
                  onClick={() => scrollToSection('faq')} 
                  className="text-left py-2 px-4 text-primary-foreground/95 hover:text-primary-foreground hover:bg-primary-foreground/10 transition-all duration-200"
                  data-testid="mobile-link-faq"
                >
                  FAQ
                </button>
                <button 
                  onClick={() => scrollToSection('quote')} 
                  className="text-left py-2 px-4 text-primary-foreground/95 hover:text-primary-foreground hover:bg-primary-foreground/10 transition-all duration-200"
                  data-testid="mobile-link-quote"
                >
                  Request Your Quote
                </button>
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}