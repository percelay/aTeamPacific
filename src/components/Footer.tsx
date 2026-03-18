import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-text-main text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Image
              src="/images/logo.png"
              alt="A Team Pacific Roofing, Inc."
              width={200}
              height={54}
              className="h-14 w-auto brightness-0 invert"
            />
            <p className="mt-5 text-white/60 leading-relaxed max-w-md">
              A Team Pacific Roofing, Inc. is a commercial roofing contractor
              whose management and field personnel have worked together for over
              23+ years. &ldquo;Nothing Beats a TEAM!&rdquo;
            </p>
            <p className="mt-4 text-sm text-white/40">
              Hawaii Contractors License #CT-29003
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 transition-colors duration-200 hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-5">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                <span className="text-white/60 text-sm">
                  91-567 Nukuawa Street
                  <br />
                  Kapolei, HI 96707
                </span>
              </li>
              <li>
                <a
                  href="tel:8086828096"
                  className="flex items-center gap-3 text-white/60 text-sm transition-colors duration-200 hover:text-primary"
                >
                  <Phone size={18} className="text-primary shrink-0" />
                  (808) 682-8096
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@ateampacific.com"
                  className="flex items-center gap-3 text-white/60 text-sm transition-colors duration-200 hover:text-primary"
                >
                  <Mail size={18} className="text-primary shrink-0" />
                  info@ateampacific.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            &copy; {new Date().getFullYear()} A Team Pacific Roofing, Inc. All
            rights reserved.
          </p>
          <p className="text-sm text-white/40">
            &ldquo;Nothing Beats a TEAM!&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
}
