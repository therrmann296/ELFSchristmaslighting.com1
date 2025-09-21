import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Elves_decorating_snowy_roof_2b35441b.png";
import houseImage from "@assets/image_1758489061671.png";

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
          <div className="space-y-4 text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight">
              Seattle's Most Magical Christmas Light Displays, Made Effortless
            </h1>
            <p className="text-lg opacity-90">
              E.L.F. Christmas Lighting provides premier, all-inclusive service. From custom design to post-season storage, we handle everything.
            </p>
            
            <div className="flex flex-wrap gap-4 py-2">
              <div className="flex items-center gap-2">
                <span>🛡️</span>
                <span>Licensed and Insured</span>
              </div>
              <div className="flex items-center gap-2">
                <span>⭐</span>
                <span>5-Star Rated</span>
              </div>
              <div className="flex items-center gap-2">
                <span>⚡</span>
                <span>Commercial-Grade LEDs</span>
              </div>
            </div>
            
            <Button 
              size="lg"
              onClick={scrollToQuote}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-testid="button-hero-quote"
            >
              Get Your Free Quote Today
            </Button>
            
            <div className="mt-6 rounded-xl bg-white/10 p-4 backdrop-blur-sm border border-white/25">
              <p className="italic text-sm mb-2">
                "Last year I spent an entire weekend trying to put lights, almost fell off the roof, and still wasn't happy with my lights. This year we used elf christmas lighting and I didn't lift a finger! The kids got a kick out of watching the elves set up our display, 100% will be using them again next year"
              </p>
              <div className="flex items-center justify-between text-accent">
                <strong>– Jared L.</strong>
                <span>★★★★★</span>
              </div>
            </div>
          </div>
          
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative max-w-2xl w-full">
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