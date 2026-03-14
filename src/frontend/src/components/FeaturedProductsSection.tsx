import { Button } from "@/components/ui/button";
import { Tag } from "lucide-react";
import { motion } from "motion/react";

const products = [
  { id: 1, name: "Scalpel Handle No. 3", art: "SK-001", category: "Surgical" },
  { id: 2, name: "Needle Holder 18cm", art: "SK-002", category: "Surgical" },
  { id: 3, name: "Tissue Forceps 14cm", art: "SK-003", category: "Surgical" },
  { id: 4, name: "Hemostatic Forceps", art: "SK-004", category: "Surgical" },
  {
    id: 5,
    name: "Surgical Scissors 14cm",
    art: "SK-005",
    category: "Surgical",
  },
  { id: 6, name: "Retractor Set", art: "SK-006", category: "Surgical" },
];

export function FeaturedProductsSection() {
  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-heading">Featured Products</h2>
          <p className="section-subheading">
            Precision-crafted instruments for the discerning healthcare
            professional
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              data-ocid={`products.item.${product.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-white rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden group"
            >
              {/* Visual placeholder */}
              <div className="h-40 navy-gradient flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-1 bg-white/40 rounded-full mx-auto mb-2" />
                  <div className="w-24 h-0.5 bg-white/25 rounded-full mx-auto mb-2" />
                  <div className="w-12 h-1 bg-white/40 rounded-full mx-auto" />
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Tag className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground font-mono">
                    Art# {product.art}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-primary text-lg mb-1">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {product.category} Instruments
                </p>
                <Button
                  size="sm"
                  data-ocid={`products.inquiry_button.${product.id}`}
                  onClick={scrollToContact}
                  className="w-full bg-primary hover:bg-primary/90"
                >
                  Send Inquiry
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
