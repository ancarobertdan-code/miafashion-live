import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useSiteContent } from "@/content/SiteContentProvider";
import { SectionTitle } from "@/components/SectionTitle";

export default function Contact() {
  const siteConfig = useSiteContent();

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-6 md:px-12 max-w-3xl">
        <div className="mb-16">
          <SectionTitle
            title={siteConfig.contact.title}
            subtitle={siteConfig.contact.subtitle}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-12"
        >
          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <h3 className="font-serif text-xl mb-2">Adresă</h3>
                <a
                  href="https://maps.google.com/?q=Strada+Republicii+nr.+8A,+515100+Abrud,+Alba,+Romania"
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors leading-relaxed underline-offset-4 hover:underline"
                >
                  {siteConfig.contact.info.address}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary shrink-0">
                <Phone size={20} />
              </div>
              <div>
                <h3 className="font-serif text-xl mb-2">Telefon</h3>
                <div className="flex flex-col gap-1">
                  <a
                    href="tel:+40764444477"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    +40 764 444 477
                  </a>
                  <a
                    href="tel:+40750829463"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    +40 750 829 463
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary shrink-0">
                <Mail size={20} />
              </div>
              <div>
                <h3 className="font-serif text-xl mb-2">Email</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {siteConfig.contact.info.email}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary shrink-0">
                <Clock size={20} />
              </div>
              <div>
                <h3 className="font-serif text-xl mb-2">Program</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {siteConfig.contact.info.hours.weekdays}<br/>
                  {siteConfig.contact.info.hours.weekend}
                </p>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <a
            href="https://maps.google.com/?q=Strada+Republicii+nr.+8A,+515100+Abrud,+Alba,+Romania"
            target="_blank"
            rel="noreferrer"
            className="w-full h-64 bg-card border border-border rounded-none flex items-center justify-center relative overflow-hidden group cursor-pointer"
          >
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80')] opacity-20 grayscale bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" />
            <div className="relative z-10 flex flex-col items-center text-muted-foreground">
              <MapPin size={32} className="mb-2 text-primary" />
              <span className="font-serif italic">Deschide în Google Maps</span>
            </div>
          </a>
        </motion.div>
      </div>
    </div>
  );
}
