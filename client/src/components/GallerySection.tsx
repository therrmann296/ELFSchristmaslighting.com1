import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { useState, useEffect } from "react";

// Gallery assets
import professionalDisplay from "@assets/generated_images/Professional_Christmas_light_display_e982e1d1.png";
import luxuryDisplay from "@assets/generated_images/Luxury_Christmas_light_display_116f4bb0.png";
import bigHouse from "@assets/Galley/Houses/big house photo.png";
import dallasHouse from "@assets/Galley/Houses/Dallas-Best-residentail-christmas-light-install-400x300.jpeg";
import garlandExample from "@assets/Galley/Garland/garland example.png";
import treeWrap from "@assets/Galley/Trees/Tree wrap.jpeg";

interface GallerySectionProps {
  className?: string;
}

interface GalleryImage {
  src: string;
  alt: string;
  title: string;
}

interface Category {
  id: string;
  label: string;
  description: string;
  images: GalleryImage[];
}

const GalleryImageCard = ({ 
  image, 
  categoryId,
  index 
}: { 
  image: GalleryImage;
  categoryId: string;
  index: number;
}) => (
  <Card className="hover-elevate" data-testid={`card-gallery-${categoryId}-${index}`}>
    <CardContent className="p-0">
      <AspectRatio ratio={16 / 9}>
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          className="w-full h-full object-cover rounded-lg"
          data-testid={`img-gallery-${categoryId}-${index}`}
        />
      </AspectRatio>
      <div className="p-3">
        <h4 className="text-sm font-medium text-foreground">{image.title}</h4>
      </div>
    </CardContent>
  </Card>
);

export default function GallerySection({ className = "" }: GallerySectionProps) {
  const [activeTab, setActiveTab] = useState("houses");

  const CATEGORIES: Category[] = [
    {
      id: "houses",
      label: "Houses",
      description: "Complete residential Christmas lighting transformations",
      images: [
        {
          src: professionalDisplay,
          alt: "Professional Christmas light display on residential home",
          title: "Professional Display"
        },
        {
          src: luxuryDisplay,
          alt: "Luxury Christmas lighting installation",
          title: "Luxury Installation"
        },
        {
          src: bigHouse,
          alt: "Large residential home with Christmas lights",
          title: "Premium Home Display"
        },
        {
          src: dallasHouse,
          alt: "Dallas residential Christmas light installation",
          title: "Dallas Installation"
        }
      ]
    },
    {
      id: "garland-wreaths",
      label: "Garland & Wreaths",
      description: "Beautiful garland and wreath installations for doors, windows, and walkways",
      images: [
        {
          src: garlandExample,
          alt: "Christmas garland installation example",
          title: "Garland Installation"
        }
      ]
    },
    {
      id: "roof-ground",
      label: "Roof & Ground Lighting",
      description: "Roofline lighting, ground stakes, and pathway illumination",
      images: []
    },
    {
      id: "trees",
      label: "Trees",
      description: "Tree wrapping and tree lighting installations",
      images: [
        {
          src: treeWrap,
          alt: "Tree wrapping with Christmas lights",
          title: "Tree Wrap Service"
        }
      ]
    }
  ];

  // Handle deep linking with URL hash
  useEffect(() => {
    const hash = window.location.hash.replace('#gallery-', '');
    const validTabs = CATEGORIES.map(cat => cat.id);
    if (hash && validTabs.includes(hash)) {
      setActiveTab(hash);
    }
  }, []);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    window.location.hash = `gallery-${value}`;
  };

  return (
    <section id="gallery" className={`py-16 bg-background ${className}`}>
      <div className="container mx-auto px-6">
        <h2 className="text-center text-3xl md:text-4xl font-serif font-bold text-foreground mb-8">
          Our Holiday Masterpieces
        </h2>
        
        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-8">
            {CATEGORIES.map((category) => (
              <TabsTrigger 
                key={category.id} 
                value={category.id}
                className="text-sm font-medium"
              >
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>
          
          {CATEGORIES.map((category) => (
            <TabsContent key={category.id} value={category.id} className="space-y-6">
              <div className="text-center">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {category.label}
                </h3>
                <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
                  {category.description}
                </p>
              </div>
              
              {category.images.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {category.images.map((image, index) => (
                    <GalleryImageCard
                      key={index}
                      image={image}
                      categoryId={category.id}
                      index={index}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="bg-secondary/20 rounded-lg p-8 max-w-md mx-auto">
                    <p className="text-muted-foreground text-sm">
                      Gallery images for this category coming soon!
                    </p>
                  </div>
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}