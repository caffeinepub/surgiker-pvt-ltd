import { Mail, MapPin, Phone } from "lucide-react";
import { SiFacebook, SiLinkedin, SiWhatsapp } from "react-icons/si";

const quickLinks = [
  { label: "Home", href: "home" },
  { label: "About Us", href: "about" },
  { label: "Our Categories", href: "categories" },
  { label: "Catalogue Request", href: "catalogue" },
  { label: "Contact Us", href: "contact" },
];

const categories = [
  "Surgical Instruments",
  "Dental Instruments",
  "Veterinary Instruments",
  "Single Use Instruments",
];

export function Footer() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="navy-gradient text-white">
      <div className="container mx-auto px-4 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <img
              src="/assets/generated/surgiker-logo-transparent.dim_400x120.png"
              alt="Surgiker Pvt Ltd"
              className="h-10 w-auto object-contain mb-4 brightness-200"
            />
            <p className="text-blue-200 text-sm leading-relaxed mb-4">
              Manufacturers &amp; Suppliers of premium surgical instruments from
              Kolkata, India. Serving healthcare professionals across Asia.
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-blue-300 hover:text-white transition-colors"
              >
                <SiFacebook className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-blue-300 hover:text-white transition-colors"
              >
                <SiLinkedin className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/919830000000"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="text-blue-300 hover:text-white transition-colors"
              >
                <SiWhatsapp className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.href)}
                    className="text-blue-200 hover:text-white text-sm transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">
              Categories
            </h4>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => scrollTo("categories")}
                    className="text-blue-200 hover:text-white text-sm transition-colors text-left"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">
              Contact
            </h4>
            <div className="space-y-3">
              <div className="flex gap-2 text-blue-200 text-sm">
                <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                <span>Kolkata - 700 089, West Bengal, India</span>
              </div>
              <div className="flex gap-2 text-blue-200 text-sm">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <a href="mailto:info@surgiker.com" className="hover:text-white">
                  info@surgiker.com
                </a>
              </div>
              <div className="flex gap-2 text-blue-200 text-sm">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <a href="tel:+919830000000" className="hover:text-white">
                  +91 98300 XXXXX
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-blue-300">
          <span>© {year} Surgiker Pvt Ltd. All Rights Reserved.</span>
          <span>
            Built with ❤️ using{" "}
            <a
              href={utmLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white underline"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
