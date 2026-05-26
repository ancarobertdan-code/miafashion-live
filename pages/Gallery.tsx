import { useState } from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/SectionTitle";
import { Lightbox } from "@/components/Lightbox";
import { useSiteContent } from "@/content/SiteContentProvider";
import { useGalleryImages } from "@/content/useGalleryImages";

export default function Gallery() {
  const siteConfig = useSiteContent();
  const { items } = useGalleryImages();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <SectionTitle
            title={siteConfig.gallery.title}
            subtitle={siteConfig.gallery.subtitle}
            centered
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "50px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="relative group cursor-pointer overflow-hidden bg-muted"
              data-gallery-item="true"
              onClick={() => openLightbox(i)}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-auto block object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                onError={(e) => {
                  const container = e.currentTarget.closest("[data-gallery-item]");
                  if (container instanceof HTMLElement) container.style.display = "none";
                }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-white tracking-widest text-xs uppercase font-semibold border border-white/50 px-6 py-2 backdrop-blur-sm">
                  Mărește
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Lightbox
        images={items.map((i) => i.src)}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setCurrentIndex}
      />
    </div>
  );
}
