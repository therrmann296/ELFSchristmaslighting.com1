import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Elves_decorating_snowy_roof_2b35441b.png";
import houseImage from "@assets/image_1758752183921.png";

interface HeroProps {
  className?: string;
}

export default function Hero({ className = "" }: HeroProps) {
  const scrollToQuote = () => {
    const element = document.getElementById('quote');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="top" className={`relative min-h-[75vh] bg-secondary text-secondary-foreground ${className}`}>
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 to-black/55" />
      <div className="container relative mx-auto px-6 py-18">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-9 items-center min-h-[75vh]">
          <div className="space-y-6 md:space-y-8 text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight">
              Bellevue's Premier Christmas Light Installation Service
            </h1>
            <p className="text-lg opacity-90">
              Custom designs. Professional installation. Complete seasonal care. Zero hassle.
            </p>
            
            
            <div className="flex flex-col items-center md:items-start gap-2">
              <Button 
                onClick={scrollToQuote}
                className="bg-primary text-primary-foreground hover-elevate active-elevate-2 py-5 text-lg md:py-4 md:text-lg font-semibold w-full md:w-auto md:px-10 shadow-lg transition-all duration-200 transform hover:scale-[1.02] border border-primary-border"
                data-testid="button-hero-quote"
              >
                See Your Home's Potential
              </Button>
              <p className="text-xs opacity-70 text-white">30 second form - No Obligation</p>
            </div>
          </div>
          
          {/* House image - partial view on mobile, full view on desktop */}
          <div className="relative">
            {/* Mobile partial image preview */}
            <div className="lg:hidden mt-4">
              <div className="relative h-40 overflow-hidden bg-white rounded-xl shadow-lg">
                <img 
                  src={houseImage} 
                  alt="Beautiful Christmas light display on house by ELF Christmas Lighting"
                  className="w-full h-full object-cover object-bottom rounded-lg"
                  loading="eager"
                  decoding="async"
                  width="800"
                  height="600"
                  data-testid="img-hero-house-mobile"
                />
                {/* Subtle fade at top to indicate more content */}
                <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-white/30 to-transparent"></div>
              </div>
            </div>
            
            {/* Desktop full image */}
            <div className="hidden lg:flex relative justify-center lg:justify-end">
              <div className="relative max-w-2xl w-2/3">
                <div className="relative bg-white p-2 rounded-xl shadow-2xl transform hover:scale-105 transition-transform duration-300">
                  <img 
                    src={houseImage} 
                    alt="Beautiful Christmas light display on house by ELF Christmas Lighting"
                    className="w-full h-auto rounded-lg"
                    loading="eager"
                    decoding="async"
                    width="800"
                    height="600"
                    data-testid="img-hero-house"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}