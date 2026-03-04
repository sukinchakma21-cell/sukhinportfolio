"use client";

import { Award, BarChart3, CheckCircle2, Star, Users } from "lucide-react";
import { motion } from "motion/react";
import HeadingOne from "./shared/heading/HeadingOne";
import MainContainer from "./shared/container/MainContainer";

const stats = [
  {
    label: "SEO Experience",
    value: "2+ Years",
    icon: Award,
    color: "text-brand-400",
  },
  {
    label: "Keywords Ranked",
    value: "100+",
    icon: BarChart3,
    color: "text-emerald-400",
  },
  {
    label: "Successful Projects",
    value: "20+",
    icon: Users,
    color: "text-indigo-400",
  },
  {
    label: "Traffic Growth",
    value: "Proven",
    icon: Star,
    color: "text-amber-400",
  },
];

export const TrustProof = () => {
  return (
    <section className="py-6 relative theme">
      <MainContainer>
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Text */}
          <div className="space-y-8">
            <div className="flex items-center gap-1.5 flex-wrap">
              <HeadingOne text="Why Businesses" />
              <HeadingOne text="Trust Me" className="gradient-text" />
            </div>
            <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
              I help startups, local businesses, and e-commerce brands dominate
              search results and generate consistent organic leads using ethical
              and proven SEO strategies.
            </p>

            <ul className="space-y-4">
              {[
                "✅ 2+ Years of SEO Experience",
                "✅ 100+ Keywords Ranked on Google",
                "✅ 20+ Successful SEO Projects",
                "✅ Proven Traffic & Revenue Growth",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-gray-800 dark:text-gray-200 font-medium text-lg"
                >
                  <CheckCircle2 className="text-emerald-500 w-6 h-6 shrink-0" />
                  {item.replace("✅ ", "")}
                </li>
              ))}
            </ul>

            <div className="pt-6">
              <a
                href="/about"
                className="inline-flex items-center gap-2 text-brand-400 dark:text-brand-300 font-bold hover:text-brand-300 dark:hover:text-brand-200 transition-colors group"
              >
                Learn More About Me
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </a>
            </div>
          </div>

          {/* Right Stats Grid */}
          <div className="grid grid-cols-2 md:gap-6 gap-3">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="dark:glass bg-gray-100 dark:bg-gray-900 p-8 rounded-3xl text-center space-y-4 hover:border-brand-500/30 transition-all
                             border border-gray-100 dark:border-gray-700"
              >
                <div
                  className={`w-12 h-12 mx-auto rounded-xl bg-gray-200/80 dark:bg-white/5 flex items-center justify-center`}
                >
                  <stat.icon className={`${stat.color} w-6 h-6`} />
                </div>
                <div>
                  <p className="md:text-3xl text-[14px] font-display font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 md:text-sm text-[10px] font-medium uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </MainContainer>
    </section>
  );
};
