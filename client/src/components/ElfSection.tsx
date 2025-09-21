import { useEffect, useRef, useState } from "react";
import goldSnowflakesImage from "@assets/background - gold and snowflakes_1758440228580.png";
import bigHousePhoto from "@assets/big house photo_1758441190990.png";
import dallasResidentialPhoto from "@assets/Dallas-Best-residentail-christmas-light-install-400x300_1758441188733.jpeg";
import treeWrapPhoto from "@assets/Tree wrap_1758441194133.jpeg";

interface ElfSectionProps {
  className?: string;
}

const SnowflakeAnimation = () => {
  // Generate random positions for more natural snowfall
  const generateSnowflakes = (count: number, size: string, opacity: string) => {
    return Array.from({ length: count }, (_, i) => ({
      left: Math.random() * 100,
      delay: Math.random() * 20,
      duration: 8 + Math.random() * 12,
      key: `${size}-${i}`
    }));
  };

  const largeSnowflakes = generateSnowflakes(15, 'large', 'opacity-30');
  const mediumSnowflakes = generateSnowflakes(20, 'medium', 'opacity-25');
  const smallSnowflakes = generateSnowflakes(25, 'small', 'opacity-20');

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <style>{`
        @keyframes snowfall {
          0% {
            transform: translateY(-100px) translateX(0px) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(calc(100vh + 100px)) translateX(100px) rotate(360deg);
            opacity: 0;
          }
        }
        .snowflake {
          animation: snowfall linear infinite;
        }
      `}</style>
      
      {/* Large snowflakes */}
      {largeSnowflakes.map((flake) => (
        <span
          key={flake.key}
          className={`absolute text-3xl ${largeSnowflakes[0].key.includes('large') ? 'opacity-30' : ''} snowflake text-white/40`}
          style={{
            left: `${flake.left}%`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            top: '-100px'
          }}
        >
          ❄
        </span>
      ))}
      
      {/* Medium snowflakes */}
      {mediumSnowflakes.map((flake) => (
        <span
          key={flake.key}
          className="absolute text-xl opacity-25 snowflake text-white/30"
          style={{
            left: `${flake.left}%`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            top: '-100px'
          }}
        >
          ❅
        </span>
      ))}
      
      {/* Small snowflakes */}
      {smallSnowflakes.map((flake) => (
        <span
          key={flake.key}
          className="absolute text-lg opacity-20 snowflake text-white/20"
          style={{
            left: `${flake.left}%`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            top: '-100px'
          }}
        >
          ✦
        </span>
      ))}

      {/* Additional decorative snowflakes using different characters */}
      {generateSnowflakes(10, 'star', 'opacity-15').map((flake) => (
        <span
          key={flake.key}
          className="absolute text-sm opacity-15 snowflake text-white/15"
          style={{
            left: `${flake.left}%`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            top: '-100px'
          }}
        >
          ✨
        </span>
      ))}
    </div>
  );
};

const ElfRow = ({ letter, title, description, index }: { 
  letter: string; 
  title: string; 
  description: string; 
  index: number; 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (rowRef.current) {
      observer.observe(rowRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={rowRef}
      className={`flex items-center gap-6 transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
      }`}
      style={{ transitionDelay: `${index * 0.2}s` }}
    >
      <div className="flex h-24 w-24 items-center justify-center text-6xl font-bold text-primary">
        {letter}
      </div>
      <div>
        <h3 className="text-2xl font-bold text-foreground">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </div>
    </div>
  );
};

export default function ElfSection({ className = "" }: ElfSectionProps) {
  const [titleVisible, setTitleVisible] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const elfData = [
    {
      letter: "E",
      title: "Enchantment",
      description: "Creating magical displays that captivate and delight"
    },
    {
      letter: "L", 
      title: "Lumination",
      description: "Professional-grade lighting that illuminates your home"
    },
    {
      letter: "F",
      title: "Festivity", 
      description: "Bringing joy and celebration to your neighborhood"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTitleVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );

    if (titleRef.current) {
      observer.observe(titleRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToQuote = () => {
    const element = document.getElementById('quote');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const galleryImages = [
    {
      src: bigHousePhoto,
      alt: "Luxury home with professional Christmas lighting display",
      title: "Premium Residential Display"
    },
    {
      src: dallasResidentialPhoto,
      alt: "Beautiful residential Christmas light installation",
      title: "Professional Installation"
    },
    {
      src: treeWrapPhoto,
      alt: "Expert tree wrapping with Christmas lights",
      title: "Tree Wrapping Service"
    }
  ];

  return (
    <section className={`relative overflow-hidden py-24 lg:py-32 ${className}`}>
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${goldSnowflakesImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          filter: 'contrast(1.05) saturate(1.1) brightness(1.02)',
          transform: 'translateZ(0)',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          WebkitTransform: 'translateZ(0)'
        } as React.CSSProperties}
      />
      <SnowflakeAnimation />
      <div className="container relative mx-auto px-6">
        <h2 
          ref={titleRef}
          className={`text-center text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-12 transition-all duration-800 ease-out ${
            titleVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-16'
          }`}
        >
          E.L.F. is the North Pole's Premier Christmas Decoration Agency
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - ELF Content */}
          <div className="space-y-8">
            {elfData.map((elf, index) => (
              <ElfRow
                key={elf.letter}
                letter={elf.letter}
                title={elf.title}
                description={elf.description}
                index={index}
              />
            ))}
          </div>
          
          {/* Right Column - Image Gallery */}
          <div className="space-y-6">
            <h3 className="text-2xl font-serif font-bold text-foreground text-center mb-6">
              Our Professional Work
            </h3>
            <div className="relative space-y-8">
              {galleryImages.map((image, index) => (
                <div 
                  key={index}
                  className={`group cursor-pointer transition-all duration-300 hover:scale-105 ${
                    index % 2 === 0 ? 'ml-0 mr-8' : 'ml-8 mr-0'
                  }`}
                  onClick={scrollToQuote}
                  data-testid={`gallery-image-${index}`}
                  style={{
                    transform: `translateY(${index * 20}px)`
                  }}
                >
                  <div className="relative overflow-hidden rounded-lg shadow-lg bg-white/10 backdrop-blur-sm border border-white/25">
                    <div className="aspect-square w-full">
                      <img 
                        src={image.src} 
                        alt={image.alt}
                        className="w-full h-full object-contain bg-white/5 transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-4 right-4">
                        <p className="text-white font-medium text-sm">{image.title}</p>
                        <p className="text-white/80 text-xs mt-1">Click for Free Quote</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-8">
              <button
                onClick={scrollToQuote}
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-lg font-medium transition-colors duration-300"
                data-testid="button-gallery-quote"
              >
                Get Your Free Quote Today
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}