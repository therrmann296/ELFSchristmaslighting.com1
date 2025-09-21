import professionalDisplay from "@assets/generated_images/Professional_Christmas_light_display_e982e1d1.png";
import luxuryDisplay from "@assets/generated_images/Luxury_Christmas_light_display_116f4bb0.png";

interface GallerySectionProps {
  className?: string;
}

const GalleryTile = ({ 
  image, 
  alt, 
  isPlaceholder = false 
}: { 
  image?: string; 
  alt: string; 
  isPlaceholder?: boolean; 
}) => (
  <div className="aspect-video rounded-lg overflow-hidden shadow-lg hover-elevate">
    {isPlaceholder ? (
      <div className="w-full h-full bg-secondary flex items-center justify-center text-secondary-foreground">
        <span className="text-center">More gallery images coming soon!</span>
      </div>
    ) : (
      <img 
        src={image} 
        alt={alt}
        className="w-full h-full object-cover"
        data-testid={`gallery-image-${alt.toLowerCase().replace(/\s+/g, '-')}`}
      />
    )}
  </div>
);

export default function GallerySection({ className = "" }: GallerySectionProps) {
  return (
    <section id="gallery" className={`py-16 bg-background ${className}`}>
      <div className="container mx-auto px-6">
        <h2 className="text-center text-3xl md:text-4xl font-serif font-bold text-foreground mb-8">
          Our Holiday Masterpieces
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GalleryTile 
            image={professionalDisplay}
            alt="Professional Christmas light display"
          />
          <GalleryTile 
            image={luxuryDisplay}
            alt="Luxury Christmas light display"
          />
          <GalleryTile 
            alt="Coming soon"
            isPlaceholder={true}
          />
        </div>
      </div>
    </section>
  );
}