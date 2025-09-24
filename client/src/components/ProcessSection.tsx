import { Card, CardContent } from "@/components/ui/card";
import { motion, useReducedMotion } from "framer-motion";

interface ProcessSectionProps {
  className?: string;
}

const ProcessStep = ({ step, title, subtitle, description, shouldReduceMotion }: { 
  step: number; 
  title: string; 
  subtitle: string;
  description: string;
  shouldReduceMotion: boolean;
}) => {
  // Individual animation variants for each step
  const stepVariants = shouldReduceMotion ? {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } }
  } : {
    hidden: { 
      opacity: 0, 
      y: 24,
      scale: 0.96
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { 
        duration: 0.6,
        ease: "easeOut",
        delay: (step - 1) * 0.1 // Slight stagger based on step number
      }
    }
  };

  return (
    <motion.div
      variants={stepVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ amount: 0.3 }} // Removed once: true for reversible animations
      className="text-center"
    >
    <Card className="hover-elevate">
      <CardContent className="p-6">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-lg font-bold">
          {step}
        </div>
        <h3 className="mb-2 text-lg font-semibold">{title}</h3>
        <h4 className="mb-3 text-base font-medium text-primary">{subtitle}</h4>
        <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
      </CardContent>
    </Card>
    </motion.div>
  );
};


// Header animation variant
const headerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

export default function ProcessSection({ className = "" }: ProcessSectionProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;
  
  // Create reduced motion variants for header
  const getHeaderVariants = () => shouldReduceMotion ? {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } }
  } : headerVariants;

  const steps = [
    {
      step: 1,
      title: "Personalized Design Consultation",
      subtitle: "We Create Your Vision",
      description: "Share your dreams (or let us inspire you) during a complimentary consultation. Within 24 hours, receive a detailed proposal with a digital rendering of your transformed home—no obligation, no pressure."
    },
    {
      step: 2,
      title: "Professional Installation",
      subtitle: "Our Experts Bring Magic to Life",
      description: "Our licensed, insured team arrives on schedule with everything needed. Using commercial-grade LEDs and time-tested techniques, we create a display that will shine brilliantly all season long."
    },
    {
      step: 3,
      title: "Worry-Free Season",
      subtitle: "Enjoy While We Monitor",
      description: "Your only job? Enjoy the compliments. We handle everything else—including free bulb replacements and adjustments if anything needs attention."
    },
    {
      step: 4,
      title: "Seamless Removal & Storage",
      subtitle: "We'll Handle Next Year Too",
      description: "After the holidays, we carefully remove, label, and store the entire display in our secure facility. Same beautiful design ready for next season—or create something new!"
    }
  ];

  return (
    <section id="process" className="py-20 md:py-24 bg-[#0b321a] text-[#e8ebe9]">
      <div className="container mx-auto px-6">
        <motion.h2 
          variants={getHeaderVariants()}
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.3 }}
          className="text-center text-3xl md:text-4xl font-serif font-bold mb-8 text-[#ffffff]"
        >
          Your Effortless Path to Holiday Brilliance
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <ProcessStep
              key={step.step}
              step={step.step}
              title={step.title}
              subtitle={step.subtitle}
              description={step.description}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}