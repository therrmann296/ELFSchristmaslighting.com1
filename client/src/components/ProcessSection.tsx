import { Card, CardContent } from "@/components/ui/card";

interface ProcessSectionProps {
  className?: string;
}

const ProcessStep = ({ step, title, description }: { 
  step: number; 
  title: string; 
  description: string; 
}) => (
  <Card className="text-center hover-elevate">
    <CardContent className="p-6">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-lg font-bold">
        {step}
      </div>
      <h3 className="mb-3 text-lg font-semibold">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </CardContent>
  </Card>
);

export default function ProcessSection({ className = "" }: ProcessSectionProps) {
  const steps = [
    {
      step: 1,
      title: "Get Your Custom Design",
      description: "You tell us your vision (or we create one for you!), and we provide a free, no-obligation quote with a digital mockup of your home."
    },
    {
      step: 2,
      title: "The Elves Arrive", 
      description: "Our professional, uniformed team arrives on schedule to bring your design to life with meticulous care."
    },
    {
      step: 3,
      title: "Enjoy a Flawless Season",
      description: "We guarantee your lights will shine brightly all season long. If a bulb goes out, we'll be there to fix it, free of charge."
    },
    {
      step: 4,
      title: "Seamless Takedown & Storage",
      description: "After the holidays, we carefully take down, label, and store your lights in our secure facility, ready for next year."
    }
  ];

  return (
    <section id="process" className="py-16 bg-[#0b321a] text-[#e8ebe9]">
      <div className="container mx-auto px-6">
        <h2 className="text-center text-3xl md:text-4xl font-serif font-bold mb-8 text-[#ffffff]">
          Our Process For Your Hassle-Free and Ladder-Free Holiday
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <ProcessStep
              key={step.step}
              step={step.step}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}