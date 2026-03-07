import {
  ArrowUpRight,
  Facebook,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaWhatsapp } from "react-icons/fa";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-white/5 pt-20 pb-10 px-6 transition-colors duration-300">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-2 group">
            <Image
              className="w-30"
              src="/logo1.png"
              alt="Logo"
              width={300}
              height={300}
            />
          </Link>

          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
            Helping businesses dominate Google and AI-powered search results
            with advanced SEO strategies, technical optimization, and
            high-quality link building.
          </p>

          <div className="flex gap-4">
            {[
              {
                Icon: Linkedin,
                href: " https://www.linkedin.com/in/sukhin-chakma-organicseospecialist",
              },
              {
                Icon: Facebook,
                href: " https://www.facebook.com/profile.php?id=100078973791869",
              },
              { Icon: FaWhatsapp, href: "https://wa.me/01571238617" },
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-slate-300 dark:border-white/10 
                flex items-center justify-center 
                text-slate-600 dark:text-slate-400 
                hover:text-brand-500 dark:hover:text-brand-400 
                hover:border-brand-400/40 
                transition-all duration-300"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-6">
          <h4 className="text-slate-900 dark:text-white font-semibold uppercase tracking-wider text-xs">
            Quick Links
          </h4>

          <ul className="space-y-3">
            {["About", "Services", "Case Studies", "Blog", "Contact"].map(
              (link) => (
                <li key={link}>
                  <Link
                    href={`/${link.toLowerCase().replace(" ", "-")}`}
                    className="text-slate-600 dark:text-slate-400 
                    hover:text-brand-500 dark:hover:text-brand-400 
                    text-sm flex items-center gap-1 group transition-colors"
                  >
                    {link}
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </Link>
                </li>
              ),
            )}
          </ul>
        </div>

        {/* Services */}
        <div className="space-y-6">
          <h4 className="text-slate-900 dark:text-white font-semibold uppercase tracking-wider text-xs">
            Services
          </h4>

          <ul className="space-y-3">
            {[
              "Keyword Research",
              "On-Page SEO",
              "Off-Page SEO",
              "Technical SEO",
              "Local SEO",
              "GBP Optimization",
              "Link Building",
              "E-Commerce SEO",
              "Shopify SEO",
              "Wix SEO",
            ].map((service) => (
              <li key={service}>
                <Link
                  href="/services"
                  className="text-slate-600 dark:text-slate-400 
                  hover:text-brand-500 dark:hover:text-brand-400 
                  text-sm transition-colors"
                >
                  {service}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="space-y-6">
          <h4 className="text-slate-900 dark:text-white font-semibold uppercase tracking-wider text-xs">
            Contact Info
          </h4>

          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-slate-600 dark:text-slate-400 text-sm">
              <Mail
                size={18}
                className="text-brand-500 dark:text-brand-400 shrink-0"
              />
              <a
                href="mailto:sukinchakma21@gmail.com"
                className="hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                sukinchakma21@gmail.com
              </a>
            </li>

            <li className="flex items-start gap-3 text-slate-600 dark:text-slate-400 text-sm">
              <Phone
                size={18}
                className="text-brand-500 dark:text-brand-400 shrink-0"
              />
              <a
                href="tel:+8801571238617"
                className="hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                +880 1571238617
              </a>
            </li>

            <li className="flex items-start gap-3 text-slate-600 dark:text-slate-400 text-sm">
              <MapPin
                size={18}
                className="text-brand-500 dark:text-brand-400 shrink-0"
              />
              <a
                href="https://www.google.com/maps/search/?api=1&query=Khagrachari,Bangladesh"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                Khagrachari, Bangladesh
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div
        className="max-w-7xl mx-auto pt-8 border-t border-slate-200 dark:border-white/5 
      flex flex-col md:flex-row justify-between items-center gap-4 
      text-xs text-slate-500 dark:text-slate-400 transition-colors"
      >
        <p>
          &copy; {new Date().getFullYear()} Sukhin Chakma. All rights reserved.
        </p>

        <div className="flex gap-6">
          <a
            href="#"
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Terms of Service
          </a>
          <a
            href="#"
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Sitemap
          </a>
        </div>
      </div>
    </footer>
  );
};
