import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { useSiteContent } from "@/content/SiteContentProvider";
import { images } from "@/content/images";
import { SectionTitle } from "@/components/SectionTitle";

export default function Home() {
  const siteConfig = useSiteContent();
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[100dvh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={images.brand.storefront} 
            alt="Showroom MIA FASHION" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>
        
        <div className="container relative z-10 mx-auto px-6 flex flex-col items-center text-center mt-20">
          <motion.img 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            src={images.brand.logo}
            alt={siteConfig.brand.name}
            className="w-32 md:w-48 h-32 md:h-48 object-cover rounded-full border border-primary/30 shadow-2xl shadow-primary/10 mb-8"
          />
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-wide text-foreground mb-4 drop-shadow-lg"
          >
            {siteConfig.brand.name}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-primary tracking-[0.3em] uppercase text-sm md:text-base mb-12"
          >
            {siteConfig.brand.tagline} • {siteConfig.home.hero.subtitle}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <Link href="/galerie">
              <span className="inline-flex items-center gap-3 border border-primary/50 bg-primary/10 hover:bg-primary hover:text-primary-foreground text-primary px-8 py-4 uppercase tracking-widest text-xs transition-all duration-500 cursor-pointer">
                {siteConfig.home.hero.cta}
                <ArrowRight size={16} />
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 md:py-32 container mx-auto px-6 md:px-12 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <SectionTitle title={siteConfig.home.intro.title} centered />
          <div className="space-y-6 text-muted-foreground text-lg md:text-xl leading-relaxed md:leading-loose text-left md:text-center">
            {siteConfig.home.intro.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Featured Pieces */}
      <section className="py-24 bg-card border-y border-border">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <SectionTitle 
              title={siteConfig.home.featured.title} 
              subtitle={siteConfig.home.featured.subtitle} 
            />
            <Link href="/galerie">
              <span className="inline-flex items-center gap-2 text-primary hover:text-primary/80 uppercase tracking-widest text-xs font-semibold transition-colors cursor-pointer pb-2 border-b border-primary/30 hover:border-primary">
                {siteConfig.home.featured.cta}
                <ArrowRight size={14} />
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {images.products.slice(0, 3).map((src, i) => (
              <motion.div
                key={src}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="group relative aspect-[3/4] overflow-hidden bg-muted"
              >
                <img 
                  src={src} 
                  alt="Rochie de seară" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Manifesto/Quote */}
      <section className="py-32 container mx-auto px-6 flex justify-center items-center">
        <motion.blockquote 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-3xl text-center"
        >
          <p className="font-serif text-2xl md:text-4xl leading-relaxed text-foreground italic">
            {siteConfig.home.manifesto.text}
          </p>
        </motion.blockquote>
      </section>

      {/* Atmosphere / CTA */}
      <section className="relative py-32 overflow-hidden border-t border-border">
        <div className="absolute inset-0 z-0">
          <img 
            src={images.brand.storefront} 
            alt="Interior Showroom" 
            className="w-full h-full object-cover opacity-20 scale-105"
          />
        </div>
        <div className="container relative z-10 mx-auto px-6 md:px-12 flex justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-background/80 backdrop-blur-xl border border-border/50 p-12 md:p-16 max-w-2xl text-center"
          >
            <SectionTitle title={siteConfig.home.atmosphere.title} centered />
            <p className="text-muted-foreground text-lg leading-relaxed">
              {siteConfig.home.atmosphere.text}
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
