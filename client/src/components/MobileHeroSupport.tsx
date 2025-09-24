import houseImage from "@assets/image_1758752183921.png";

interface MobileHeroSupportProps {
  className?: string;
}

export default function MobileHeroSupport({ className = "" }: MobileHeroSupportProps) {
  return (
    <section className={`lg:hidden py-12 md:py-16 bg-background ${className}`} data-testid="section-mobile-hero-support">
      <div className="container mx-auto px-6">
        {/* House Image for Mobile */}
        <div className="relative flex justify-center mb-8">
          <div className="relative max-w-md w-full">
            <div className="relative bg-white p-2 rounded-xl shadow-2xl">
              <img 
                src={houseImage} 
                alt="Beautiful Christmas light display on house by ELF Christmas Lighting"
                className="w-full h-auto rounded-lg"
                loading="lazy"
                decoding="async"
                width="800"
                height="600"
                data-testid="img-mobile-hero-house"
              />
            </div>
          </div>
        </div>

        {/* Feature Badges for Mobile */}
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
            <span className="text-2xl">🛡️</span>
            <div>
              <div className="font-semibold text-foreground">Fully Licensed & Insured</div>
              <div className="text-sm text-muted-foreground">Protected peace of mind</div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
            <span className="text-2xl">⭐</span>
            <div>
              <div className="font-semibold text-foreground">5-Star White Glove Service</div>
              <div className="text-sm text-muted-foreground">Concierge-level care from start to finish</div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
            <span className="text-2xl">💡</span>
            <div>
              <div className="font-semibold text-foreground">Commercial-Grade LED Brilliance</div>
              <div className="text-sm text-muted-foreground">Professional quality that outshines the rest</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}