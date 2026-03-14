import { Award } from "lucide-react";
import { motion } from "motion/react";

const certs = [
  {
    name: "ISO 9001:2015",
    desc: "Quality Management Systems",
    color: "bg-blue-50 border-blue-200 text-primary",
  },
  {
    name: "ISO 13485",
    desc: "Medical Devices Quality Management",
    color: "bg-green-50 border-green-200 text-green-800",
  },
  {
    name: "CE Marking",
    desc: "European Conformity Standard",
    color: "bg-indigo-50 border-indigo-200 text-indigo-800",
  },
  {
    name: "GMP Certified",
    desc: "Good Manufacturing Practices",
    color: "bg-amber-50 border-amber-200 text-amber-800",
  },
];

export function CertificatesSection() {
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
          <h2 className="section-heading">Our Certifications</h2>
          <p className="section-subheading">
            Internationally certified quality you can trust
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {certs.map((cert, idx) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className={`${cert.color} border-2 rounded-xl p-6 text-center`}
            >
              <Award className="h-8 w-8 mx-auto mb-3 opacity-70" />
              <div className="font-display font-bold text-lg mb-1">
                {cert.name}
              </div>
              <div className="text-xs opacity-75">{cert.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
