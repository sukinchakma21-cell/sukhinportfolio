"use client";
import { motion } from "motion/react";
import {
  Search,
  Globe,
  Link2,
  ShoppingCart,
  Rocket,
  Key,
  MapPin,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Settings,
} from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { CTA } from "@/components/CTA";
import MainContainer from "@/components/shared/container/MainContainer";

const services = [
  {
    id: "keyword",
    title: "Keyword Research",
    desc: "Competitor analysis, long-tail targeting, content planning.",
    icon: Key,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    details: ["Competitor analysis", "Long-tail targeting", "Content planning"],
  },
  {
    id: "on-page",
    title: "On-Page SEO",
    desc: "Keyword optimization, meta tags, content optimization, internal linking, image SEO, UX improvements, page speed.",
    icon: Search,
    color: "text-brand-400",
    bg: "bg-brand-500/10",
    details: [
      "Keyword optimization",
      "Meta tags",
      "Content optimization",
      "Internal linking",
      "Image SEO",
      "UX improvements",
      "Page speed",
    ],
  },
  {
    id: "off-page",
    title: "Off-Page SEO",
    desc: "Authority backlinks, brand mentions, outreach, guest posting.",
    icon: Globe,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    details: [
      "Authority backlinks",
      "Brand mentions",
      "Outreach",
      "Guest posting",
    ],
  },
  {
    id: "technical",
    title: "Technical SEO",
    desc: "Site structure, XML sitemaps, robots.txt, canonical tags, mobile-friendliness, core web vitals.",
    icon: Settings,
    color: "text-slate-400",
    bg: "bg-slate-500/10",
    details: [
      "Site structure",
      "XML sitemaps",
      "Robots.txt",
      "Canonical tags",
      "Mobile-friendliness",
      "Core web vitals",
    ],
  },
  {
    id: "local",
    title: "Local SEO",
    desc: "Google Map ranking, citations, NAP, backlinks.",
    icon: MapPin,
    color: "text-lime-400",
    bg: "bg-lime-500/10",
    details: ["Google Map ranking", "Citations", "NAP", "Backlinks"],
  },
  {
    id: "gbp",
    title: "GBP Optimization",
    desc: "Profile optimization, posting strategy, review optimization.",
    icon: BarChart3,
    color: "text-sky-400",
    bg: "bg-sky-500/10",
    details: [
      "Profile optimization",
      "Posting strategy",
      "Review optimization",
    ],
  },
  {
    id: "link-building",
    title: "Link Building",
    desc: "Editorial links, niche edits, outreach.",
    icon: Link2,
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
    details: ["Editorial links", "Niche edits", "Outreach"],
  },
  {
    id: "ecommerce",
    title: "E-Commerce SEO",
    desc: "WooCommerce, Shopify, Php SEO, product SEO, schema.",
    icon: ShoppingCart,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    details: ["WooCommerce", "Shopify", "Php SEO", "Product SEO", "Schema"],
  },
  {
    id: "shopify",
    title: "Shopify SEO",
    desc: "Technical SEO, speed, schema, product optimization.",
    icon: Rocket,
    color: "text-rose-400",
    bg: "bg-rose-500/10",
    details: ["Technical SEO", "Speed", "Schema", "Product optimization"],
  },
  {
    id: "wix",
    title: "Wix SEO",
    desc: "Technical setup, content optimization, speed, mobile optimization.",
    icon: Globe,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    details: [
      "Technical setup",
      "Content optimization",
      "Speed",
      "Mobile optimization",
    ],
  },
];

export default function ServicesComponent() {
  return (
    <div className="pt-32 theme">
      <SEOHead
        title="Professional SEO Services That Drive Traffic, Rankings & Sales 🚀"
        description="Hire professional SEO expert Sukhin Chakma for proven SEO strategies that increase rankings, organic traffic & sales. Get a free SEO audit today."
      />

      <section className="">
        <MainContainer className=" text-center space-y-6">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold leading-tight">
            Professional <span className="gradient-text">SEO Services</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            I offer a full suite of SEO services designed to help your business
            dominate search results and generate consistent organic leads.
          </p>
        </MainContainer>
      </section>

      <section className="py-12">
        <MainContainer className=" grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="dark:bg-gray-800  bg-gray-100 p-4 md:p-6 rounded-3xl md:rounded-[2.5rem] space-y-6 md:space-y-8 flex flex-col hover:border-brand-500/30 transition-all group"
            >
              <div className="flex items-center gap-4 md:gap-6">
                <div
                  className={`w-12 h-12 md:w-16 md:h-16 ${service.bg} rounded-xl md:rounded-2xl flex items-center justify-center group-hover:rotate-6 transition-transform shrink-0`}
                >
                  <service.icon
                    className={`${service.color} w-6 h-6 md:w-8 md:h-8`}
                  />
                </div>
                <h3 className="text-xl md:text-3xl font-display font-bold leading-tight">
                  {service.title}
                </h3>
              </div>

              <p className=" text-base md:text-lg leading-relaxed">
                {service.desc}
              </p>

              <div className="space-y-4 grow">
                <p className="font-bold text-xs md:text-sm uppercase tracking-widest">
                  Includes:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
                  {service.details.map((detail) => (
                    <div
                      key={detail}
                      className="flex items-center gap-2  text-xs md:text-sm"
                    >
                      <CheckCircle2 className="text-emerald-500 w-3.5 h-3.5 md:w-4 md:h-4 shrink-0" />
                      {detail}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6">
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 text-brand-400 font-bold hover:text-brand-300 transition-colors group/link"
                >
                  Get Your Free SEO Audit
                  <ArrowRight className="w-5 h-5 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </MainContainer>
      </section>

      <CTA />
    </div>
  );
}
