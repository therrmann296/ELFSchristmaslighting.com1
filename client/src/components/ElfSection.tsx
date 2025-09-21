import { useEffect, useRef, useState } from "react";
import elvesDecoratingImage from "@assets/Elves decorating house_1758439782175.png";

interface ElfSectionProps {
  className?: string;
}

const SnowflakeAnimation = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Large snowflakes */}
      {[15, 27, 39, 51, 63, 75, 87, 99].map((left, i) => (
        <span
          key={`large-${i}`}
          className="absolute top-[-5%] text-4xl opacity-90 animate-bounce"
          style={{
            left: `${left}%`,
            animationDuration: `${8 + 2 * i}s`,
            animationDelay: `${i * 0.5}s`,
            transform: 'translateY(-5vh)',
          }}
        >
          ❄
        </span>
      ))}
      
      {/* Medium snowflakes */}
      {[25, 40, 55, 70, 85].map((left, i) => (
        <span
          key={`medium-${i}`}
          className="absolute top-[-5%] text-2xl opacity-80 animate-pulse"
          style={{
            left: `${left}%`,
            animationDuration: `${6 + 1.5 * i}s`,
            animationDelay: `${0.7 * i}s`,
            transform: 'translateY(-5vh)',
          }}
        >
          ❅
        </span>
      ))}
      
      {/* Small snowflakes */}
      {[10, 64, 91].map((left, i) => (
        <span
          key={`small-${i}`}
          className="absolute top-[-5%] text-lg opacity-70 animate-spin"
          style={{
            left: `${left}%`,
            animationDuration: `${4 + 3 * i}s`,
            animationDelay: `${0.6 * i}s`,
            transform: 'translateY(-5vh)',
          }}
        >
          ✦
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
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'
      }`}
      style={{ transitionDelay: `${index * 0.2}s` }}
    >
      <div className="flex h-24 w-24 items-center justify-center text-6xl font-bold text-primary">
        {letter}
      </div>
      <div>
        <h3 className="text-2xl font-bold text-white">{title}</h3>
        <p className="text-white/90">{description}</p>
      </div>
    </div>
  );
};

export default function ElfSection({ className = "" }: ElfSectionProps) {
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

  return (
    <section className={`relative overflow-hidden py-16 ${className}`}>
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${elvesDecoratingImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/40" />
      <SnowflakeAnimation />
      
      <div className="container relative mx-auto px-6">
        <h2 className="text-center text-3xl md:text-4xl font-serif font-bold text-white mb-8">
          E.L.F. is the North Pole's preferred Christmas Decoration Agency
        </h2>
        
        <div className="space-y-6">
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
      </div>
    </section>
  );
}