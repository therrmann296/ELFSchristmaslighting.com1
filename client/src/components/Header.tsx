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
      <div className="container mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-16 w-16 items-center justify-center rounded-lg shadow-md bg-[#ffffff0d]">
              <img src={elfIcon} alt="E.L.F. Christmas Lighting logo" className="h-12 w-12 object-contain" />
            </div>
            <button 
              onClick={() => scrollToSection('top')}
              className="text-xl font-bold text-primary-foreground hover:opacity-90"
              data-testid="link-brand"
            >
              E.L.F. Christmas Lighting
            </button>
          </div>
          
          <nav className={`${isMenuOpen ? 'flex' : 'hidden'} md:flex items-center gap-4`}>
            <button 
              onClick={() => scrollToSection('services')}
              className="text-primary-foreground/95 hover:text-primary-foreground hover:underline"
              data-testid="link-services"
            >
              Services
            </button>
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
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => window.open('tel:14252246362')}
              className="border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              data-testid="button-phone"
            >
              📞 (425) 224-6362
            </Button>
            <Button 
              size="sm"
              onClick={() => scrollToSection('quote')}
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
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
          <div className="mt-4 flex flex-col gap-2 md:hidden">
            <button onClick={() => scrollToSection('services')} className="text-left text-primary-foreground/95 hover:text-primary-foreground">Services</button>
            <button onClick={() => scrollToSection('process')} className="text-left text-primary-foreground/95 hover:text-primary-foreground">Our process</button>
            <button onClick={() => scrollToSection('gallery')} className="text-left text-primary-foreground/95 hover:text-primary-foreground">Gallery</button>
            <button onClick={() => scrollToSection('reviews')} className="text-left text-primary-foreground/95 hover:text-primary-foreground">Reviews</button>
          </div>
        )}
      </div>
    </header>
  );
}