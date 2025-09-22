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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white">
                <img 
                  src="/attached_assets/Elf - isolated -no background - Copy_1758438845495.png" 
                  alt="E.L.F. Christmas Lighting Logo"
                  className="h-6 w-6 object-contain"
                />
              </div>
              <strong className="text-lg">E.L.F. Christmas Lighting</strong>
            </div>
            <p className="mb-4 text-primary-foreground/90">
              Seattle Metro's premier experts in Enchantment, Lumination, and Festivity
            </p>
            <div className="text-primary-foreground">
              📞 (425) 224-6362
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
            <ul className="space-y-2 text-primary-foreground/90">
              <li>Seattle & Bellevue</li>
              <li>Kirkland & Redmond</li>
              <li>Issaquah & Woodinville</li>
              <li>Mercer Island & Medina</li>
              <li>North Bend & Auburn</li>
              <li>New Castle</li>
              <li>And surrounding areas</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-primary-foreground/30 text-center text-primary-foreground/85">
          © 2024 E.L.F. Christmas Lighting. All rights reserved.
        </div>
      </div>
    </footer>
  );
}