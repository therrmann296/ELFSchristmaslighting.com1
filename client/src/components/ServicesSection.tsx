import { Card, CardContent } from "@/components/ui/card";

interface ServicesSectionProps {
  className?: string;
}

interface Service {
  name: string;
  description: string;
}

const ServiceCard = ({ title, services }: { title: string; services: Service[] }) => (
  <Card className="hover-elevate">
    <CardContent className="p-6">
      <h3 className="mb-6 text-xl font-semibold text-center text-foreground">{title}</h3>
      <div className="space-y-4">
        {services.map((service, index) => (
          <div key={index} className="">
            <h4 className="font-medium text-foreground mb-1">{service.name}</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
);

export default function ServicesSection({ className = "" }: ServicesSectionProps) {
  const services = [
    {
      title: "Design Services",
      services: [
        {
          name: "Architectural Light Mapping",
          description: "Custom-cut lighting that highlights your home's unique features"
        },
        {
          name: "Grand Entrance Packages",
          description: "Stunning wreaths and garland for doors, columns, and railings"
        },
        {
          name: "Landscape Illumination",
          description: "Professional tree wrapping and garden lighting"
        },
        {
          name: "Custom Color Themes",
          description: "From classic warm white to festive multicolor displays"
        }
      ]
    },
    {
      title: "Installation Services",
      services: [
        {
          name: "Professional-Grade Installation",
          description: "Licensed, insured experts using commercial equipment"
        },
        {
          name: "Premium LED Technology",
          description: "Energy-efficient, weather-resistant, brilliant displays"
        },
        {
          name: "Structural Integration",
          description: "Seamless installation that protects your property"
        }
      ]
    },
    {
      title: "Maintenance Services",
      services: [
        {
          name: "24/7 Season Support",
          description: "We're on call whenever you need us"
        },
        {
          name: "Complimentary Bulb Replacement",
          description: "If anything dims, we brighten it—free"
        },
        {
          name: "Mid-Season Adjustments",
          description: "Weather happens; we'll keep everything perfect"
        }
      ]
    },
    {
      title: "Storage Services",
      services: [
        {
          name: "Climate-Controlled Storage",
          description: "Your lights stay pristine in our secure facility"
        },
        {
          name: "Professional Organization",
          description: "Everything labeled and ready for next year"
        },
        {
          name: "Annual Design Flexibility",
          description: "Keep your design or refresh it—your choice"
        }
      ]
    }
  ];

  return (
    <section id="services" className={`py-20 md:py-24 bg-accent ${className}`}>
      <div className="container mx-auto px-6">
        <h2 className="text-center text-3xl md:text-4xl font-serif font-bold text-foreground mb-12">
          Complete Holiday Transformation Services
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