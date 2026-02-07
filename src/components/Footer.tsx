import { Phone, MapPin, Mail } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Facilities", href: "#facilities" },
  { name: "Rooms", href: "#rooms" },
  { name: "Locations", href: "#locations" },
  { name: "Contact", href: "#contact" },
];

export const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">
                  PG
                </span>
              </div>
              <span className="font-bold text-xl">The PG</span>
            </div>
            <p className="text-secondary-foreground/70 mb-4">
              Affordable • Comfortable • Student Friendly
            </p>
            <p className="text-sm text-secondary-foreground/60">
              Your home away from home. Providing comfortable accommodation for
              students since 2018.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-secondary-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary" />
                <a
                  href="tel:+919958480041"
                  className="text-secondary-foreground/70 hover:text-primary transition-colors"
                >
                  +91 99584 80041
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary" />
                <a
                  href="tel:+919319163457"
                  className="text-secondary-foreground/70 hover:text-primary transition-colors"
                >
                  +91 93191 63457
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-1" />
                <span className="text-secondary-foreground/70">
                  Chipiyana Buzurg, Ghaziabad, UP – 201009
                </span>
              </li>
            </ul>
          </div>

          {/* Location */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Our Branches</h4>
            <ul className="space-y-2 text-secondary-foreground/70">
              <li>📍 Ghaziabad - Branch 1</li>
              <li>📍 Ghaziabad - Branch 2</li>
              <li>📍 Dehradun</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 pt-8 text-center">
          <p className="text-secondary-foreground/60 text-sm">
            © {new Date().getFullYear()} The PG. All rights reserved. | Made
            with ❤️ for students
          </p>
        </div>
      </div>
    </footer>
  );
};
