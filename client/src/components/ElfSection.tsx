import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import goldSnowflakesImage from "@assets/background - gold and snowflakes_1758440228580.png";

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
            transform: translateY(calc(200vh + 200px)) translateX(100px) rotate(360deg);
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
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress for this element with proper offsets
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "end 0.1"]
  });

  // Transform scroll progress to opacity (appears on scroll down, disappears on scroll up)
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [30, 0, 0, -30]);

  // Get the rest of the word after the first letter
  const restOfWord = title.slice(1);

  return (
    <div ref={containerRef} className="relative">
      <motion.div
        style={{ 
          opacity,
          y
        }}
        className="transform-gpu"
        transition={{ type: "tween", ease: "easeOut" }}
      >
        <div className="flex items-end gap-0 mb-3">
          <motion.span 
            className="text-6xl font-bold text-primary leading-none"
            style={{ opacity }}
          >
            {letter}
          </motion.span>
          <motion.span 
            className="text-3xl font-bold text-foreground leading-none pb-1"
            style={{ opacity }}
          >
            {restOfWord}
          </motion.span>
        </div>
        <motion.p 
          className="text-muted-foreground text-lg pl-2"
          style={{ opacity }}
        >
          {description}
        </motion.p>
      </motion.div>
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


  return (
    <section id="about" className={`relative overflow-hidden py-24 lg:py-32 ${className}`}>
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
          className={`text-center text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-20 transition-all duration-800 ease-out ${
            titleVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-16'
          }`}
        >
          About the E.L.F. Organization
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-stretch">
          {/* Left Column - ELF Animation */}
          <div className="flex flex-col">
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-6">
              <div className="text-center md:text-left">The E.L.F. is the only official Christmas Lighting agency in the North Pole</div>
            </h3>
            <div className="space-y-8 flex-grow flex flex-col justify-start">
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
          
          {/* Right Column - Why Choose Us */}
          <div className="flex flex-col">
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-6">
              <div className="text-center md:text-left">The E.L.F. Difference</div>
            </h3>
            <div className="flex-grow flex flex-col justify-start">
              <p className="text-lg text-foreground/90 leading-relaxed mb-8">We aren't just some pressure washing, roofing, gutter cleaning or landscaping company doing off season work. We are a Christmas lighting installation company first and foremost and that is the ONLY thing we do. This means that when you hire E.L.F., you hire specialists that have one job and that is to provide you with a Christmas lighting experience so special that somehow you'll actually look forward to the darker days of the PNW winter.  Our goal is not quantity of jobs, but quality of service that we can provide. We want to be able to treat you as if you are one of our family.</p>
              
              {/* Feature badges */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-2">
                  <span className="text-xl">🛡️</span>
                  <div>
                    <div className="font-semibold text-foreground">Fully Licensed & Insured</div>
                    <div className="text-sm text-foreground/70">Protected peace of mind</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-xl">⭐</span>
                  <div>
                    <div className="font-semibold text-foreground">5-Star White Glove Service</div>
                    <div className="text-sm text-foreground/70">Concierge-level care from start to finish</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-xl">💡</span>
                  <div>
                    <div className="font-semibold text-foreground">Commercial-Grade LED Brilliance</div>
                    <div className="text-sm text-foreground/70">Professional quality that outshines the rest</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-xl">✅</span>
                  <div>
                    <div className="font-semibold text-foreground">100% Satisfaction Guarantee</div>
                    <div className="text-sm text-foreground/70">Your complete happiness is our promise</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-xl">🎅</span>
                  <div>
                    <div className="font-semibold text-foreground">A touch of Christmas Whimsy</div>
                    <div className="text-sm text-foreground/70">Making the season magical and memorable</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}