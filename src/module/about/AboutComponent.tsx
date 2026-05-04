"use client";

import { CTA } from "@/components/CTA";
import { SEOHead } from "@/components/SEOHead";
import MainContainer from "@/components/shared/container/MainContainer";
import { Images } from "@/lib/images";
import {
  Award,
  CheckCircle2,
  Heart,
  ShieldCheck,
  Wrench,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";

const coreExpertise = [
  "On-Page SEO",
  "Technical SEO",
  "High-Quality Link Building",
  "E-Commerce & Shopify SEO",
  "Local SEO & GBP Optimization",
  "Advanced Keyword Research",
];

const tools = [
  "Ahrefs",
  "SEMrush",
  "Screaming Frog",
  "Google Search Console",
  "Google Analytics 4",
  "WordPress",
  "Shopify",
  "RankMath",
];

export default function AboutPageComponent() {
  return (
    <div className="pt-32 transition-colors duration-300 theme">
      <SEOHead
        title="About Sukhin Chakma — Organic SEO Specialist | Growth Strategist"
        description="Learn more about Sukhin Chakma, a professional SEO expert with 2+ years of experience helping businesses rank higher and grow revenue."
      />

      <section className="px-6 pb-24 ">
        <MainContainer>
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight text-slate-900 dark:text-white">
                About <span className="gradient-text">Sukhin Chakma</span>
              </h1>

              <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed">
                I'm Sukhin Chakma, an Organic SEO Specialist focused on helping
                businesses grow through sustainable search engine optimization,
                with hands-on experience in SEO strategy, technical optimization
                and high-quality link building. I work to improve website
                visibility, increase organic traffic and attract the right
                audience.
              </p>

              <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed">
                My approach is simple: ethical SEO, data-driven decisions and
                long-term results. Instead of quick fixes or paid ads, I focus
                on building strong search foundations that help businesses rank
                higher on Google and turn visitors into real customers.
              </p>

              <div className="p-4 dark:glass rounded-3xl border border-brand-500/20 bg-white/40 dark:bg-white/5">
                <p className="text-slate-900 dark:text-white font-bold text-xl mb-2 flex items-center gap-2">
                  <Heart className="text-rose-500 fill-rose-500" /> My Mission
                </p>

                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  Help businesses dominate search results and turn traffic into
                  revenue through ethical and sustainable SEO practices.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative"
            >
              <Image
                src={Images.hero}
                alt="Sukhin Chakma Profile"
                className="rounded-[3rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 w-full"
                referrerPolicy="no-referrer"
                width={500}
                height={500}
              />

              <div className="absolute -top-6 -left-6 glass p-6 rounded-2xl border border-brand-500/20 bg-white/50 dark:bg-white/5">
                <Award className="text-brand-500 dark:text-brand-400 w-10 h-10 mb-2" />
                <p className="text-slate-900 dark:text-white font-bold">
                  2+ Years
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-xs">
                  Experience
                </p>
              </div>
            </motion.div>
          </div>
        </MainContainer>
      </section>

      <section className="py-24 px-6 bg-slate-100 dark:bg-slate-900/50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Core Expertise */}
          <div className="space-y-8">
            <h3 className="text-2xl font-display font-bold flex items-center gap-3 text-slate-900 dark:text-white">
              <Zap className="text-brand-500 dark:text-brand-400" /> Core
              Expertise
            </h3>

            <ul className="space-y-4">
              {coreExpertise.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-slate-700 dark:text-slate-300 font-medium"
                >
                  <CheckCircle2 className="text-emerald-500 w-5 h-5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Tools I Use */}
          <div className="space-y-8">
            <h3 className="text-2xl font-display font-bold flex items-center gap-3 text-slate-900 dark:text-white">
              <Wrench className="text-brand-500 dark:text-brand-400" /> Tools I
              Use
            </h3>

            <div className="flex flex-wrap gap-3">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="px-4 py-2 glass rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 bg-white/40 dark:bg-white/5"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Why Choose Me */}
          <div className="space-y-8">
            <h3 className="text-2xl font-display font-bold flex items-center gap-3 text-slate-900 dark:text-white">
              <ShieldCheck className="text-brand-500 dark:text-brand-400" /> Why
              Choose Me?
            </h3>

            <ul className="space-y-4">
              {[
                "White-hat SEO strategies",
                "Transparent reporting",
                "Result-driven campaigns",
                "Clear communication",
                "Long-term growth mindset",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-slate-700 dark:text-slate-300 font-medium"
                >
                  <CheckCircle2 className="text-emerald-500 w-5 h-5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
}
