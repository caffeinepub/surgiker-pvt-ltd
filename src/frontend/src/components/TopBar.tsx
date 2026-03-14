import { Mail, Phone } from "lucide-react";
import { SiFacebook, SiLinkedin, SiWhatsapp } from "react-icons/si";

export function TopBar() {
  return (
    <div className="navy-gradient text-white text-sm py-2">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-4">
          <a
            href="mailto:info@surgiker.com"
            className="flex items-center gap-1.5 hover:text-blue-200 transition-colors"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>info@surgiker.com</span>
          </a>
          <a
            href="tel:+919830000000"
            className="flex items-center gap-1.5 hover:text-blue-200 transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 98300 XXXXX</span>
          </a>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="hover:text-blue-200 transition-colors"
          >
            <SiFacebook className="h-4 w-4" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-blue-200 transition-colors"
          >
            <SiLinkedin className="h-4 w-4" />
          </a>
          <a
            href="https://wa.me/919830000000"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="hover:text-blue-200 transition-colors"
          >
            <SiWhatsapp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
