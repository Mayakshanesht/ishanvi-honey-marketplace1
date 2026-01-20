import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-xl">🐝</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-xl font-bold text-background">
                  Ishanvi
                </span>
                <span className="text-[10px] text-background/60 tracking-wider uppercase">
                  Pure Honey
                </span>
              </div>
            </div>
            <p className="text-background/70 text-sm leading-relaxed">
              <strong>Purity Is Our Surety</strong><br />
              Produce Pure and Natural Honey<br />
              Home Delivery Available
            </p>
            <div className="flex items-center gap-3">
              <a 
                href="https://instagram.com/tambenikhill" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-background/10 hover:bg-primary/20 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { path: "/", label: "Home" },
                { path: "/products", label: "Our Products" },
                { path: "/about", label: "About Us" },
                { path: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-background/70 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-background/70">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                <span>Ranjangaon Sandas, Tal: Shirur, Dist: Pune, Maharashtra - 412211</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-background/70">
                <Phone className="w-4 h-4 shrink-0 text-primary" />
                <a href="tel:+919763339595" className="hover:text-primary transition-colors">
                  +91 97633 39595
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-background/70">
                <Mail className="w-4 h-4 shrink-0 text-primary" />
                <a href="mailto:satsahebhoney@gmail.com" className="hover:text-primary transition-colors">
                  satsahebhoney@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-background/70">
                <Instagram className="w-4 h-4 shrink-0 text-primary" />
                <a 
                  href="https://instagram.com/tambenikhill" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  @tambenikhill
                </a>
              </li>
            </ul>
          </div>

          {/* Certifications */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Certifications</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-background/70">
                <div className="w-8 h-8 bg-trust/20 rounded-full flex items-center justify-center">
                  <span className="text-trust font-bold text-xs">✓</span>
                </div>
                <span>FSSAI Certified</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-background/70">
                <div className="w-8 h-8 bg-trust/20 rounded-full flex items-center justify-center">
                  <span className="text-xs">🌿</span>
                </div>
                <span>100% Organic</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-background/70">
                <div className="w-8 h-8 bg-trust/20 rounded-full flex items-center justify-center">
                  <span className="text-xs">🇮🇳</span>
                </div>
                <span>Made in India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-background/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-background/50">
            <p>© 2026 Ishanvi Honey. All rights reserved.</p>
            <p className="text-center">
              Central Sector Scheme for Formation and Promotion of 10,000 Farmer Producer Organizations (Honey FPOs)
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
