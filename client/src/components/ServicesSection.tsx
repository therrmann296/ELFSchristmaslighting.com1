import { Card, CardContent } from "@/components/ui/card";

interface ServicesSectionProps {
  className?: string;
}

const ServiceCard = ({ title, services }: { title: string; services: string[] }) => (
  <Card className="hover-elevate">
    <CardContent className="p-6">
      <h3 className="mb-4 text-xl font-semibold text-center">{title}</h3>
      <ul className="space-y-2">
        {services.map((service, index) => (
          <li key={index} className="text-muted-foreground">
            • {service}
          </li>
        ))}
      </ul>
    </CardContent>
  </Card>
);

export default function ServicesSection({ className = "" }: ServicesSectionProps) {
  const services = [
    {
      title: "Design",
      services: ["Custom color schemes", "Roofline mapping", "Tree & landscape planning"]
    },
    {
      title: "Install", 
      services: ["Professional installation", "Commercial LED lights", "Weather-resistant setup"]
    },
    {
      title: "Maintain",
      services: ["Mid-season checkups", "Quick repairs", "Bulb replacements"]
    },
    {
      title: "Takedown",
      services: ["Safe removal", "Professional storage", "Damage-free takedown"]
    }
  ];

  return (
    <section id="services" className={`py-16 bg-accent ${className}`}>
      <div className="container mx-auto px-6">
        <h2 className="text-center text-3xl md:text-4xl font-serif font-bold text-foreground mb-8">
          Complete Christmas Lighting Solutions
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              services={service.services}
            />
          ))}
        </div>
      </div>
    </section>
  );
}