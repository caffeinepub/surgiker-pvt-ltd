import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const categories = [
  {
    id: 1,
    title: "Surgical Instruments",
    description:
      "Premium stainless steel surgical instruments for all surgical specialties",
    image: "/assets/generated/category-surgical.dim_400x300.jpg",
    ocid: "categories.item.1",
  },
  {
    id: 2,
    title: "Dental Instruments",
    description: "High-quality dental tools for dental surgeons and clinics",
    image: "/assets/generated/category-dental.dim_400x300.jpg",
    ocid: "categories.item.2",
  },
  {
    id: 3,
    title: "Veterinary Instruments",
    description:
      "Precision instruments designed for veterinary surgical procedures",
    image: "/assets/generated/category-veterinary.dim_400x300.jpg",
    ocid: "categories.item.3",
  },
  {
    id: 4,
    title: "Single Use Instruments",
    description:
      "Sterile single-use disposable instruments for infection-safe procedures",
    image: "/assets/generated/category-single-use.dim_400x300.jpg",
    ocid: "categories.item.4",
  },
];

export function CategoriesSection() {
  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="categories" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-heading">Our Product Categories</h2>
          <p className="section-subheading">
            Comprehensive range of surgical instruments for healthcare
            professionals
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              data-ocid={cat.ocid}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative overflow-hidden rounded-xl shadow-card hover:shadow-card-hover transition-shadow duration-300 cursor-pointer"
              onClick={scrollToContact}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <p className="text-white text-sm">{cat.description}</p>
                <div className="flex items-center gap-1 text-blue-200 text-sm mt-2 font-medium">
                  <span>Inquire Now</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
              <div className="p-4 bg-white">
                <h3 className="font-semibold text-primary font-display text-lg">
                  {cat.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
