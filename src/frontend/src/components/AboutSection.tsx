import { Button } from "@/components/ui/button";
import { useCompanyStats } from "@/hooks/useQueries";
import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

const highlights = [
  "ISO 9001:2015 certified manufacturing process",
  "Export quality stainless steel instruments",
  "Serving 15+ countries across Asia",
  "500+ product variants available",
];

export function AboutSection() {
  const { data: stats } = useCompanyStats();

  const years = stats ? Number(stats.yearsInBusiness) : 25;
  const countries = stats ? Number(stats.countriesServed) : 15;
  const products = stats ? Number(stats.productsCount) : 500;

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-accent text-sm font-semibold tracking-widest uppercase mb-3 block">
              About Surgiker
            </span>
            <h2 className="section-heading text-left">
              Precision in Every Instrument
            </h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Surgiker Pvt Ltd, headquartered in Kolkata, West Bengal, is a
              leading manufacturer and supplier of high-quality surgical,
              dental, and veterinary instruments. Founded with a commitment to
              precision and quality, we have been serving healthcare
              professionals across India and Asia for over two decades.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Our state-of-the-art manufacturing facility produces instruments
              from premium grade stainless steel, ensuring durability and
              performance in every product. We export to Nepal, Bangladesh, Sri
              Lanka, Myanmar, Thailand, and many other countries.
            </p>

            <ul className="space-y-2 mb-8">
              {highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2 text-sm text-foreground"
                >
                  <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <Button
              onClick={scrollToContact}
              className="bg-primary hover:bg-primary/90"
            >
              Get In Touch
            </Button>
          </motion.div>

          {/* Right: stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 gap-6"
          >
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: `${years}+`, label: "Years in Business" },
                { value: `${countries}+`, label: "Countries Served" },
                { value: `${products}+`, label: "Products Available" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="navy-gradient rounded-xl p-6 text-center text-white"
                >
                  <div className="font-display text-3xl font-bold text-blue-200 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-blue-100">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="rounded-xl overflow-hidden shadow-card">
              <img
                src="/assets/generated/hero-surgical-instruments.dim_1200x500.jpg"
                alt="Surgiker manufacturing"
                className="w-full h-56 object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
