import { Link } from "wouter";
import { useSiteContent } from "@/content/SiteContentProvider";
import { images } from "@/content/images";
import { Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  const siteConfig = useSiteContent();
  return (
    <footer className="bg-card border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          <div className="md:col-span-1 flex flex-col items-start">
            <Link href="/">
              <div className="flex items-center gap-3 cursor-pointer group mb-6">
                <img 
                  src={images.brand.logo} 
                  alt={siteConfig.brand.name} 
                  className="w-12 h-12 object-cover rounded-full border border-primary/20"
                />
                <div className="flex flex-col">
                  <span className="font-serif text-xl tracking-widest text-foreground leading-none">
                    {siteConfig.brand.name}
                  </span>
                  <span className="text-[0.65rem] tracking-[0.2em] text-primary uppercase">
                    {siteConfig.brand.tagline}
                  </span>
                </div>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              {siteConfig.brand.description}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-serif text-lg text-foreground mb-2">Navigare</h4>
            {siteConfig.nav.map((item) => (
              <Link key={item.href} href={item.href}>
                <span className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-serif text-lg text-foreground mb-2">Contact</h4>
            <a
              href="https://maps.google.com/?q=Strada+Republicii+nr.+8A,+515100+Abrud,+Alba,+Romania"
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-3 text-muted-foreground text-sm hover:text-primary transition-colors"
            >
              <MapPin size={16} className="mt-1 flex-shrink-0 text-primary" />
              <span>{siteConfig.contact.info.address}</span>
            </a>
            <div className="flex flex-col gap-1">
              <a href="tel:+40764444477" className="flex items-center gap-3 text-muted-foreground text-sm hover:text-primary transition-colors">
                <Phone size={16} className="flex-shrink-0 text-primary" />
                <span>+40 764 444 477</span>
              </a>
              <a href="tel:+40750829463" className="flex items-center gap-3 text-muted-foreground text-sm hover:text-primary transition-colors pl-7">
                <span>+40 750 829 463</span>
              </a>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground text-sm">
              <Mail size={16} className="flex-shrink-0 text-primary" />
              <span>{siteConfig.contact.info.email}</span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-serif text-lg text-foreground mb-2">Social</h4>
            <div className="flex gap-4">
              <a href={siteConfig.contact.social.instagram} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-colors">
                <Instagram size={18} />
              </a>
              <a href={siteConfig.contact.social.facebook} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-colors">
                <Facebook size={18} />
              </a>
              <a href={siteConfig.contact.social.tiktok} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-label="TikTok">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-xs">
            &copy; {new Date().getFullYear()} {siteConfig.brand.name}. Toate drepturile rezervate.
          </p>
        </div>
      </div>
    </footer>
  );
}
