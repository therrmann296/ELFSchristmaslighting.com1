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
                className="bg-primary text-primary-foreground hover:bg-primary/90 py-4 text-base md:py-3 md:text-base font-semibold w-full md:w-auto md:px-8"
                data-testid="button-hero-quote"
              >
                See Your Home's Potential
              </Button>
              <div className="text-xs opacity-70 text-white">
                <p className="md:hidden">30 second form - No Obligation - No Scamy Marketing</p>
                <ul className="hidden md:block space-y-1">
                  <li>• 30 second form</li>
                  <li>• No Obligation</li>
                  <li>• No Scamy Marketing</li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* House image - hidden on mobile, shown on desktop */}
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
    </section>
  );
}