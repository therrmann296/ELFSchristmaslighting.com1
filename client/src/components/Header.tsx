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
          
          <nav className={`${isMenuOpen ? 'flex' : 'hidden'} md:flex items-center gap-8`}>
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
              Reviews
            </button>
            <button 
              onClick={() => window.open('tel:14252246362')}
              className="text-primary-foreground/95 hover:text-primary-foreground"
              data-testid="button-phone"
            >
              📞 (425) 224-6362
            </button>
            <Button 
              size="sm"
              onClick={() => scrollToSection('quote')}
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-4 py-1 text-sm"
              data-testid="button-quote-header"
            >
              Get Free Quote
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
          <div className="absolute left-0 right-0 top-full bg-primary border-t border-primary-foreground/20 shadow-xl z-50 md:hidden">
            <div className="px-6 py-4">
              <div className="text-center mb-4 pb-2 border-b border-primary-foreground/20">
                <span className="text-lg font-bold text-primary-foreground">E.L.F. Christmas Lighting</span>
              </div>
              <nav className="flex flex-col space-y-3">
                <button 
                  onClick={() => scrollToSection('about')} 
                  className="text-left py-3 px-4 text-primary-foreground/95 hover:text-primary-foreground hover:bg-primary-foreground/10 rounded-md transition-all duration-200"
                  data-testid="mobile-link-about"
                >
                  About Us
                </button>
                <button 
                  onClick={() => scrollToSection('process')} 
                  className="text-left py-3 px-4 text-primary-foreground/95 hover:text-primary-foreground hover:bg-primary-foreground/10 rounded-md transition-all duration-200"
                  data-testid="mobile-link-process"
                >
                  Our process
                </button>
                <button 
                  onClick={() => scrollToSection('gallery')} 
                  className="text-left py-3 px-4 text-primary-foreground/95 hover:text-primary-foreground hover:bg-primary-foreground/10 rounded-md transition-all duration-200"
                  data-testid="mobile-link-gallery"
                >
                  Gallery
                </button>
                <button 
                  onClick={() => scrollToSection('reviews')} 
                  className="text-left py-3 px-4 text-primary-foreground/95 hover:text-primary-foreground hover:bg-primary-foreground/10 rounded-md transition-all duration-200"
                  data-testid="mobile-link-reviews"
                >
                  Reviews
                </button>
                <button 
                  onClick={() => scrollToSection('faq')} 
                  className="text-left py-3 px-4 text-primary-foreground/95 hover:text-primary-foreground hover:bg-primary-foreground/10 rounded-md transition-all duration-200"
                  data-testid="mobile-link-faq"
                >
                  FAQ
                </button>
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}