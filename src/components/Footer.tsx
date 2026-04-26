import Link from "next/link";
import { Car, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="gradient-bg text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-accent-500 rounded-xl flex items-center justify-center">
                <Car className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold">4P&apos;s Car Dealer</h3>
            </div>
            <p className="text-primary-200 text-sm leading-relaxed">
              Pakistan&apos;s trusted destination for importing, exporting,
              buying, and selling quality vehicles. Serving customers nationwide
              with integrity and excellence since our establishment.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-accent-400">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { name: "Browse Vehicles", href: "/vehicles" },
                { name: "Sell Your Car", href: "/sell-your-car" },
                { name: "About Us", href: "/about" },
                { name: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-primary-200 hover:text-accent-300 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-accent-400">
              Our Services
            </h4>
            <ul className="space-y-2 text-sm text-primary-200">
              <li>Car Import (Japan, UAE, UK)</li>
              <li>Car Export Worldwide</li>
              <li>Local Buy &amp; Sell</li>
              <li>Vehicle Inspection</li>
              <li>Documentation &amp; Transfer</li>
              <li>Finance Assistance</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-accent-400">
              Contact Us
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-accent-400 mt-0.5 shrink-0" />
                <span className="text-primary-200">
                  Main Office, GT Road,
                  <br />
                  Lahore, Pakistan
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-accent-400 shrink-0" />
                <span className="text-primary-200">+92 300 000 0000</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-accent-400 shrink-0" />
                <span className="text-primary-200">info@4pscardealer.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-600 mt-12 pt-8 text-center text-sm text-primary-300">
          <p>
            &copy; {new Date().getFullYear()} 4P&apos;s Car Dealer. All rights
            reserved. | Pakistan&apos;s Premier Car Import &amp; Export Business
          </p>
        </div>
      </div>
    </footer>
  );
}
