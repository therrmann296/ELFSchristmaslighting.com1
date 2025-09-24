import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { useState, useEffect } from "react";

// Gallery assets
import professionalDisplay from "@assets/nice house 2 _1758752852926.png";
import bigHouse from "@assets/Galley/Houses/big house photo.png";
import newHouse from "@assets/House2_1758492107668.jpg";
import garlandExample from "@assets/front house and garland_1758752758179.png";
import newGarland from "@assets/garland_1758492172617.jpeg";
import garland3 from "@assets/garland3_1758492663477.jpg";
import treeWrap from "@assets/Galley/Trees/Tree wrap.jpeg";
import trees1 from "@assets/Trees_1758492145047.png";
import trees2 from "@assets/Trees2_1758492147133.jpeg";
import niceHouse3 from "@assets/Nice house 3_1758752902218.png";
import niceHouse4 from "@assets/Nice huse 4_1758752914270.png";
import niceHouseGarland from "@assets/Nice house with garland_1758752928894.png";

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
          className="w-full h-full object-contain rounded-lg"
          data-testid={`img-gallery-${categoryId}-${index}`}
        />
      </AspectRatio>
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
          src: bigHouse,
          alt: "Large residential home with Christmas lights",
          title: "Premium Home Display"
        },
        {
          src: newHouse,
          alt: "Modern home with professional Christmas lighting display",
          title: "Modern Home Display"
        },
        {
          src: niceHouse3,
          alt: "Beautiful Victorian-style home with comprehensive Christmas lighting",
          title: "Victorian Christmas Display"
        },
        {
          src: niceHouse4,
          alt: "Luxury brick home with colorful Christmas light display",
          title: "Colorful Luxury Display"
        },
        {
          src: niceHouseGarland,
          alt: "Elegant home with Christmas lights and garland decoration",
          title: "Elegant Garland Display"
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
        },
        {
          src: newGarland,
          alt: "Professional garland and wreath display",
          title: "Garland & Wreath Display"
        },
        {
          src: garland3,
          alt: "Elegant door entrance with Christmas garland and wreaths",
          title: "Premium Door Display"
        }
      ]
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
        },
        {
          src: trees1,
          alt: "Winter landscape with beautifully lit trees",
          title: "Winter Tree Lighting"
        },
        {
          src: trees2,
          alt: "Professional tree lighting installation",
          title: "Tree Lighting Display"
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
    <section id="gallery" className={`py-20 md:py-24 bg-background ${className}`}>
      <div className="container mx-auto px-6">
        <h2 className="text-center text-3xl md:text-4xl font-serif font-bold text-foreground mb-8">Gallery</h2>
        
        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
          <TabsList className="grid w-full grid-cols-[1fr_1.5fr_1fr] sm:grid-cols-3 gap-1 mb-8">
            {CATEGORIES.map((category) => (
              <TabsTrigger 
                key={category.id} 
                value={category.id}
                className="text-xs sm:text-sm font-medium px-3 sm:px-4 whitespace-nowrap overflow-hidden text-ellipsis"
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