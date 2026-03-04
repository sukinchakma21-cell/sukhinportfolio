import React from "react";
import { motion } from "motion/react";
import {
  Search,
  ClipboardList,
  Target,
  Settings,
  Link2,
  BarChart,
} from "lucide-react";
import MainContainer from "./shared/container/MainContainer";
import HeadingOne from "./shared/heading/HeadingOne";

const steps = [
  {
    title: "Website Audit",
    desc: "Comprehensive analysis of your current SEO performance and technical issues.",
    icon: ClipboardList,
  },
  {
    title: "Market & Competitor Research",
    desc: "Identifying opportunities and analyzing what your competitors are doing right.",
    icon: Search,
  },
  {
    title: "Keyword Strategy",
    desc: "Finding high-intent keywords that will drive qualified traffic to your site.",
    icon: Target,
  },
  {
    title: "On-Page & Technical SEO",
    desc: "Optimizing your content and structure for both users and search engines.",
    icon: Settings,
  },
  {
    title: "Link Building",
    desc: "Building high-authority backlinks to boost your domain authority.",
    icon: Link2,
  },
  {
    title: "Tracking & Optimization",
    desc: "Continuous monitoring and data-driven adjustments for long-term growth.",
    icon: BarChart,
  },
];

export const Process = () => {
  return (
    <section className="py-12 relative overflow-hidden dark:text-gray-50 text-gray-900 ">
      <MainContainer>
        <div className="text-center md:max-w-3xl w-full mx-auto mb-20 space-y-4">
          <HeadingOne text="My Growth-Focused SEO Process" />
          <p className=" md:text-lg text-[12px]">
            A systematic, data-driven approach to help your business achieve
            sustainable organic growth.
          </p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-linear-to-r from-brand-600/0 via-brand-600/50 to-brand-600/0 -translate-y-1/2" />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative z-10 group"
              >
                <div className="dark:glass bg-gray-100 dark:bg-background p-8 rounded-3xl h-full border-white/5 hover:border-brand-500/30 transition-all group-hover:-translate-y-2">
                  <div className="w-16 h-16 bg-brand-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-brand-600/20 group-hover:rotate-6 transition-transform">
                    <step.icon className=" w-8 h-8" />
                    <span className="absolute -top-3 -right-3 w-8 h-8 bg-slate-900 border border-white/10 rounded-full flex items-center justify-center text-xs font-bold text-brand-400">
                      0{i + 1}
                    </span>
                  </div>
                  <h5 className="text-xl font-bold mb-3">{step.title}</h5>
                  <p className="text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </MainContainer>
    </section>
  );
};
