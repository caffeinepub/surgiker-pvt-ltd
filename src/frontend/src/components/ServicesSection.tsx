import {
  BadgeDollarSign,
  HeadphoneOff,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    icon: ShieldCheck,
    title: "Top Quality Products",
    description:
      "All instruments are manufactured using premium grade stainless steel meeting international quality standards.",
  },
  {
    icon: Truck,
    title: "Fast Delivery Services",
    description:
      "Reliable and timely delivery across India, Nepal, Bangladesh and major Asian countries.",
  },
  {
    icon: BadgeDollarSign,
    title: "Competitive Wholesale Pricing",
    description:
      "Best wholesale prices for hospitals, clinics, distributors, and healthcare supply companies.",
  },
  {
    icon: HeadphoneOff,
    title: "Reliable Customer Support",
    description:
      "Dedicated customer support team to assist you with product selection, orders, and after-sales service.",
  },
];

export function ServicesSection() {
  return (
    <section className="py-20 navy-gradient text-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-2">
            Our Services
          </h2>
          <p className="text-blue-200 text-lg">
            What sets Surgiker apart from the competition
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((svc, idx) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="text-center p-6 rounded-xl bg-white/10 hover:bg-white/15 transition-colors border border-white/10"
            >
              <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
                <svc.icon className="h-7 w-7 text-blue-200" />
              </div>
              <h3 className="font-display font-semibold text-white text-lg mb-2">
                {svc.title}
              </h3>
              <p className="text-blue-200 text-sm leading-relaxed">
                {svc.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
