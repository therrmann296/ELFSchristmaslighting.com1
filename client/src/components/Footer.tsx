interface FooterProps {
  className?: string;
}

export default function Footer({ className = "" }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`bg-primary text-primary-foreground py-10 ${className}`}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="mb-4">
              <strong className="text-lg">E.L.F. Christmas Lighting</strong>
            </div>
            <p className="mb-4 text-primary-foreground/90">
              Seattle Metro's premier experts in Enchantment, Lumination, and Festivity
            </p>
            <div className="text-primary-foreground">
              📞 (425) 224-6362
            </div>
            <div className="text-primary-foreground">
              Support@ELFSchristmaslighting.com
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-primary-foreground/90">
              <li>Custom Design</li>
              <li>Professional Installation</li>
              <li>Season Maintenance</li>
              <li>Takedown & Storage</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Service Areas</h4>
            <div className="grid grid-cols-2 gap-x-4">
              <ul className="space-y-2 text-primary-foreground/90">
                <li>Seattle</li>
                <li>Bellevue</li>
                <li>Kirkland</li>
                <li>Redmond</li>
                <li>Issaquah</li>
                <li>Woodinville</li>
              </ul>
              <ul className="space-y-2 text-primary-foreground/90">
                <li>Mercer Island</li>
                <li>Medina</li>
                <li>North Bend</li>
                <li>Auburn</li>
                <li>New Castle</li>
                <li>And surrounding areas</li>
              </ul>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">We service Bellevue and the surrounding areas</h4>
            <div className="rounded-lg overflow-hidden border-2 border-primary-foreground/20">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15862048273!2d-122.33450485000001!3d47.610109850000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54906ca9c82e78b9%3A0x6e8b2e76e5e6a25a!2sBellevue%2C%20WA!5e0!3m2!1sen!2sus!4v1640995200001!5m2!1sen!2sus"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="E.L.F. Christmas Lighting Service Area - 25 Miles from Bellevue, WA"
                data-testid="map-service-area"
              />
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-primary-foreground/30 text-center text-primary-foreground/85">
          © 2024 E.L.F. Christmas Lighting. All rights reserved.
        </div>
      </div>
    </footer>
  );
}