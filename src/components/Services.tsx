import {
  ArrowRight,
  BarChart3,
  Globe,
  Key,
  Link2,
  MapPin,
  Rocket,
  Search,
  Settings,
  ShoppingCart,
} from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import React from "react";
import MainContainer from "./shared/container/MainContainer";
import HeadingOne from "./shared/heading/HeadingOne";

const services = [
  {
    title: "Keyword Research",
    desc: "Competitor analysis, long-tail targeting, content planning.",
    icon: Key,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
  {
    title: "On-Page SEO",
    desc: "Keyword optimization, meta tags, content optimization, internal linking, image SEO, UX improvements, page speed.",
    icon: Search,
    color: "text-brand-400",
    bg: "bg-brand-500/10",
  },
  {
    title: "Off-Page SEO",
    desc: "Authority backlinks, brand mentions, outreach, guest posting.",
    icon: Globe,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    title: "Technical SEO",
    desc: "Site structure, XML sitemaps, robots.txt, canonical tags, mobile-friendliness, core web vitals.",
    icon: Settings,
    color: "text-slate-400",
    bg: "bg-slate-500/10",
  },
  {
    title: "Local SEO",
    desc: "Google Map ranking, citations, NAP, backlinks.",
    icon: MapPin,
    color: "text-lime-400",
    bg: "bg-lime-500/10",
  },
  {
    title: "GBP Optimization",
    desc: "Profile optimization, posting strategy, review optimization.",
    icon: BarChart3,
    color: "text-sky-400",
    bg: "bg-sky-500/10",
  },
  {
    title: "Link Building",
    desc: "Editorial links, niche edits, outreach.",
    icon: Link2,
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
  },
  {
    title: "E-Commerce SEO",
    desc: "WooCommerce, Shopify, Php SEO, product SEO, schema.",
    icon: ShoppingCart,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    title: "Shopify SEO",
    desc: "Technical SEO, speed, schema, product optimization.",
    icon: Rocket,
    color: "text-rose-400",
    bg: "bg-rose-500/10",
  },
  {
    title: "Wix SEO",
    desc: "Technical setup, content optimization, speed, mobile optimization.",
    icon: Globe,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
  },
];

export const Services: React.FC = () => {
  return (
    <section className="py-12  relative bg-gray-50 dark:bg-gray-900 transition-colors duration-500">
      <MainContainer>
        <div className="text-center md:max-w-3xl w-full mx-auto space-y-4">
          <HeadingOne text=" My SEO Services" />
          <p className="text-gray-700 dark:text-gray-300 md:text-lg text-[12px]">
            I offer a full suite of SEO services designed to help your business
            dominate search results and generate consistent organic leads.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-5">
          {services.map((service, i) => (
            <Link href="/services" key={i}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="dark:glass p-4 rounded-3xl hover:border-brand-500/30 group bg-gray-500/10 dark:bg-gray-800/30 transition-colors duration-500"
              >
                <div
                  className={`w-14 h-14 ${service.bg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <service.icon className={`${service.color} w-7 h-7`} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-gray-50">
                  {service.title}
                </h3>
                <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
                <p className="text-brand-400 text-sm font-bold flex items-center gap-2 group/link">
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </p>
              </motion.div>
            </Link>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-gray-900 dark:text-gray-50 font-bold hover:text-brand-400 transition-colors"
          >
            View All Services
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </MainContainer>
    </section>
  );
};
