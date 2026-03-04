"use client";

import { Images } from "@/lib/images";
import { ArrowRight, CheckCircle2, Search, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import MainContainer from "./shared/container/MainContainer";

export const Hero: React.FC = () => {
  return (
    <section className="relative py-12 overflow-hidden bg-white dark:bg-gray-900">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-600/20 dark:bg-brand-500/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/10 dark:bg-emerald-500/10 blur-[120px] rounded-full" />
      </div>
      <MainContainer>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-bold uppercase tracking-widest">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
              </span>
              🚀 Organic SEO Specialist
            </div>

            <h1 className="text-[24px] md:text-[36px] font-display font-bold leading-[1.05] tracking-tight text-gray-900 dark:text-white">
              Rank Higher. Attract Local Customers. Grow Globally.
            </h1>

            <p className="mt-4 max-w-xl text-sm sm:text-base text-gray-800 dark:text-gray-300">
              Welcome to Sukhinleads, your dedicated Organic SEO partner helping
              local businesses get discovered online — not just in your city,
              but around the world.
            </p>

            <p className="mt-4 max-w-xl text-sm sm:text-base text-gray-800 dark:text-gray-300">
              We specialize in ethical, long-term SEO strategies that improve
              your search rankings, increase website traffic and bring real
              customers to your doorstep. No paid ads. No quick tricks. Just
              sustainable growth.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 bg-brand-600 dark:bg-brand-500 hover:bg-brand-700 dark:hover:bg-brand-400 text-white rounded-full font-bold text-lg transition-all shadow-xl shadow-brand-600/25 flex items-center justify-center gap-2 group"
              >
                Get Free SEO Audit
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/case-studies"
                className="px-8 py-4 glass hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-900 dark:text-white rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2"
              >
                View Case Studies
              </Link>
            </div>

            <div className="flex flex-wrap gap-6 pt-4">
              {[
                "2+ Years Experience",
                "100+ Keywords Ranked",
                "20+ Successful Projects",
              ].map((text) => (
                <div
                  key={text}
                  className="flex items-center gap-2 text-sm text-gray-800 dark:text-gray-300 font-medium"
                >
                  <CheckCircle2 className="text-emerald-500 w-5 h-5" />
                  {text}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Image Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 glass rounded-3xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
              <Image
                src={Images.hero}
                alt="SEO Dashboard"
                className="rounded-2xl w-full h-auto"
                referrerPolicy="no-referrer"
                width={500}
                height={500}
              />

              {/* Floating Stats */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-10 -left-6 glass p-4 rounded-2xl shadow-xl border border-emerald-500/20 dark:border-emerald-400/20"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-500/20 rounded-lg">
                    <TrendingUp className="text-emerald-500 w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 dark:text-gray-300 uppercase font-bold tracking-wider">
                      Traffic Growth
                    </p>
                    <p className="text-xl font-bold  text-gray-500 dark:text-gray-300">
                      +320%
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                className="absolute bottom-10 -right-6 glass p-4 rounded-2xl shadow-xl border border-brand-500/20 dark:border-brand-400/20"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-brand-500/20 rounded-lg">
                    <Search className="text-brand-400 w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 dark:text-gray-300 uppercase font-bold tracking-wider">
                      Keywords Top 3
                    </p>
                    <p className="text-xl font-bold  text-gray-500 dark:text-gray-300">
                      25+
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-600/10 dark:bg-brand-500/20 blur-[100px] -z-10 rounded-full" />
          </motion.div>
        </div>
      </MainContainer>
    </section>
  );
};
