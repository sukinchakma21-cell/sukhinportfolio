"use client";

import { motion } from "motion/react";
import {
  TrendingUp,
  Search,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { CTA } from "@/components/CTA";

export default function CaseStadiesPageComponent() {
  return (
    <div className="pt-32 theme">
      <SEOHead
        title="SEO Case Studies | Sukhin Chakma – Real Results. Real Growth."
        description="Check out how I've helped other businesses achieve massive growth through strategic SEO. Real results, real growth."
      />

      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold leading-tight">
            Real Results. <span className="gradient-text">Real Growth.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Check out how I've helped other businesses achieve massive growth
            through strategic SEO.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 bg-slate-900/50">
        <div className="max-w-7xl mx-auto space-y-12 md:space-y-24">
          {/* Case Study 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl md:rounded-[3rem] overflow-hidden border-brand-500/20"
          >
            <div className="grid lg:grid-cols-2">
              <div className="relative aspect-[4/3] sm:aspect-video lg:aspect-auto">
                <img
                  src="https://picsum.photos/seed/case-study-1/1200/1200"
                  alt="E-Commerce Case Study"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12 space-y-2 pr-6">
                  <span className="px-3 py-1 md:px-4 md:py-1.5 bg-brand-600 text-white text-[10px] md:text-xs font-bold rounded-full uppercase tracking-widest">
                    E-Commerce
                  </span>
                  <h3 className="text-2xl md:text-4xl font-display font-bold text-white leading-tight">
                    0 → 10K Monthly Organic Traffic
                  </h3>
                </div>
              </div>

              <div className="p-6 md:p-12 lg:p-16 space-y-8 md:space-y-10">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
                  <div className="text-center p-4 glass rounded-2xl border-emerald-500/20 flex sm:flex-col items-center sm:justify-center gap-4 sm:gap-2">
                    <TrendingUp className="text-emerald-500 w-6 h-6 shrink-0" />
                    <div>
                      <p className="text-xl md:text-2xl font-display font-bold text-white">
                        10K
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                        Traffic
                      </p>
                    </div>
                  </div>
                  <div className="text-center p-4 glass rounded-2xl border-brand-500/20 flex sm:flex-col items-center sm:justify-center gap-4 sm:gap-2">
                    <Search className="text-brand-400 w-6 h-6 shrink-0" />
                    <div>
                      <p className="text-xl md:text-2xl font-display font-bold text-white">
                        25+
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                        Top 3 Keywords
                      </p>
                    </div>
                  </div>
                  <div className="text-center p-4 glass rounded-2xl border-amber-500/20 flex sm:flex-col items-center sm:justify-center gap-4 sm:gap-2">
                    <BarChart3 className="text-amber-400 w-6 h-6 shrink-0" />
                    <div>
                      <p className="text-xl md:text-2xl font-display font-bold text-white">
                        4X
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                        Revenue
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2 md:space-y-3">
                    <h4 className="text-white font-bold flex items-center gap-2 text-sm md:text-base">
                      <AlertCircle className="text-rose-500 w-4 h-4 md:w-5 md:h-5" />{" "}
                      Problem
                    </h4>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Low traffic, weak structure, zero rankings. The client was
                      struggling to get any organic visibility in a highly
                      competitive niche.
                    </p>
                  </div>

                  <div className="space-y-2 md:space-y-3">
                    <h4 className="text-white font-bold flex items-center gap-2 text-sm md:text-base">
                      <TrendingUp className="text-brand-400 w-4 h-4 md:w-5 md:h-5" />{" "}
                      Strategy
                    </h4>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Technical audit, keyword research, on-page SEO, and
                      high-authority link building.
                    </p>
                  </div>

                  <div className="space-y-2 md:space-y-3">
                    <h4 className="text-white font-bold flex items-center gap-2 text-sm md:text-base">
                      <CheckCircle2 className="text-emerald-500 w-4 h-4 md:w-5 md:h-5" />{" "}
                      Execution
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
                      {[
                        "Fixed 40+ Technical Issues",
                        "Optimized 30+ Key Pages",
                        "Built 50+ High-Quality Backlinks",
                        "Implemented Advanced Schema",
                      ].map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-slate-400 text-[11px] md:text-xs"
                        >
                          <CheckCircle2 className="text-emerald-500 w-3 h-3 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6">
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white rounded-full font-bold transition-all group"
                  >
                    Get Results Like This
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Case Study 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl md:rounded-[3rem] overflow-hidden border-brand-500/20"
          >
            <div className="grid lg:grid-cols-2">
              <div className="relative aspect-[4/3] sm:aspect-video lg:aspect-auto lg:order-2">
                <img
                  src="https://picsum.photos/seed/case-study-2/1200/1200"
                  alt="SaaS Case Study"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12 space-y-2 pr-6">
                  <span className="px-3 py-1 md:px-4 md:py-1.5 bg-indigo-600 text-white text-[10px] md:text-xs font-bold rounded-full uppercase tracking-widest">
                    SaaS / Tech
                  </span>
                  <h3 className="text-2xl md:text-4xl font-display font-bold text-white leading-tight">
                    Dominating Competitive Tech Keywords
                  </h3>
                </div>
              </div>

              <div className="p-6 md:p-12 lg:p-16 space-y-8 md:space-y-10 lg:order-1">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
                  <div className="text-center p-4 glass rounded-2xl border-emerald-500/20 flex sm:flex-col items-center sm:justify-center gap-4 sm:gap-2">
                    <TrendingUp className="text-emerald-500 w-6 h-6 shrink-0" />
                    <div>
                      <p className="text-xl md:text-2xl font-display font-bold text-white">
                        120%
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                        CTR Boost
                      </p>
                    </div>
                  </div>
                  <div className="text-center p-4 glass rounded-2xl border-brand-500/20 flex sm:flex-col items-center sm:justify-center gap-4 sm:gap-2">
                    <Search className="text-brand-400 w-6 h-6 shrink-0" />
                    <div>
                      <p className="text-xl md:text-2xl font-display font-bold text-white">
                        15+
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                        New #1 Rankings
                      </p>
                    </div>
                  </div>
                  <div className="text-center p-4 glass rounded-2xl border-amber-500/20 flex sm:flex-col items-center sm:justify-center gap-4 sm:gap-2">
                    <BarChart3 className="text-amber-400 w-6 h-6 shrink-0" />
                    <div>
                      <p className="text-xl md:text-2xl font-display font-bold text-white">
                        3X
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                        Lead Gen
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2 md:space-y-3">
                    <h4 className="text-white font-bold flex items-center gap-2 text-sm md:text-base">
                      <AlertCircle className="text-rose-500 w-4 h-4 md:w-5 md:h-5" />{" "}
                      Problem
                    </h4>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Stagnant growth and high bounce rates. The client's
                      content was not reaching the right audience despite being
                      high quality.
                    </p>
                  </div>

                  <div className="space-y-2 md:space-y-3">
                    <h4 className="text-white font-bold flex items-center gap-2 text-sm md:text-base">
                      <TrendingUp className="text-brand-400 w-4 h-4 md:w-5 md:h-5" />{" "}
                      Strategy
                    </h4>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Content gap analysis, semantic SEO, advanced internal
                      linking, and UX optimization.
                    </p>
                  </div>

                  <div className="space-y-2 md:space-y-3">
                    <h4 className="text-white font-bold flex items-center gap-2 text-sm md:text-base">
                      <CheckCircle2 className="text-emerald-500 w-4 h-4 md:w-5 md:h-5" />{" "}
                      Execution
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
                      {[
                        "Semantic Content Hubs",
                        "UX/UI SEO Audit",
                        "Competitor Content Gap",
                        "Internal Link Silos",
                      ].map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-slate-400 text-[11px] md:text-xs"
                        >
                          <CheckCircle2 className="text-emerald-500 w-3 h-3 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6">
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white rounded-full font-bold transition-all group"
                  >
                    Scale Your SaaS
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <CTA />
    </div>
  );
}
