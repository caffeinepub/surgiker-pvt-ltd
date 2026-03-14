import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";

export function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-[560px] flex items-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/assets/generated/hero-surgical-instruments.dim_1200x500.jpg')`,
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 navy-gradient opacity-80" />
      {/* Pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-blue-300 text-sm font-semibold tracking-widest uppercase mb-4 border border-blue-300/40 px-3 py-1 rounded-full">
              Surgiker Pvt Ltd — Kolkata, India
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4"
          >
            Manufacturers &amp; Suppliers of{" "}
            <span className="text-blue-300">Premium Surgical Instruments</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-blue-100 text-lg md:text-xl mb-8 max-w-xl"
          >
            Serving Healthcare Professionals across India, Nepal, Bangladesh
            &amp; Asia with precision-crafted instruments.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-wrap gap-4"
          >
            <Button
              size="lg"
              data-ocid="hero.primary_button"
              onClick={() => scrollTo("categories")}
              className="bg-white text-primary hover:bg-blue-50 font-semibold px-8"
            >
              Explore Categories
            </Button>
            <Button
              size="lg"
              variant="outline"
              data-ocid="hero.secondary_button"
              onClick={() => scrollTo("contact")}
              className="border-white text-white hover:bg-white/10 px-8"
            >
              Send Inquiry
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 cursor-pointer"
        onClick={() => scrollTo("categories")}
      >
        <ChevronDown className="h-6 w-6" />
      </motion.div>
    </section>
  );
}
