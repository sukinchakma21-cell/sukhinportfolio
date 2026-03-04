"use client";

import { CTA } from "@/components/CTA";
import { Hero } from "@/components/Hero";
import { ImageEditor } from "@/components/ImageEditor";
import { Process } from "@/components/Process";
import { SEOHead } from "@/components/SEOHead";
import { Services } from "@/components/Services";
import MainContainer from "@/components/shared/container/MainContainer";
import HeadingOne from "@/components/shared/heading/HeadingOne";
import { TrustProof } from "@/components/TrustProof";
import { ArrowRight, BarChart3, Search, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";

const Home = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sukhin Chakma",
    jobTitle: "SEO Expert & Digital Marketing Consultant",
    url: "https://sukhin-chakma.com",
    sameAs: [
      "https://linkedin.com/in/sukhin-chakma",
      "https://twitter.com/sukhin_chakma",
    ],
    description:
      "Hire professional SEO expert Sukhin Chakma for proven SEO strategies that increase rankings, organic traffic & sales.",
  };

  return (
    <div className="pt-20 theme">
      <SEOHead
        title="Organic SEO Specialist | Sukhin Chakma – Grow Your Business"
        description="Hire professional SEO expert Sukhin Chakma for proven SEO strategies that increase rankings, organic traffic & sales. Get a free SEO audit today."
        schema={schema}
      />

      <Hero />
      <TrustProof />

      {/* About Preview */}
      <section className="py-12 dark:bg-gray-800">
        <MainContainer className=" grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <Image
              src="https://picsum.photos/seed/sukhin/600/800"
              alt="Sukhin Chakma"
              className="rounded-[3rem] md:h-96 object-cover shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
              width={500}
              height={500}
            />
            <div className="absolute -bottom-8 md:-right-8 right-0 glass md:p-8 p-4 rounded-3xl border-emerald-500/20 max-w-60 bg-white/10 dark:bg-gray-700/30">
              <p className="text-emerald-400 font-bold text-4xl mb-1">100+</p>
              <p className="text-gray-200 dark:text-gray-100 text-sm font-medium">
                Keywords Ranked on Google Page 1
              </p>
            </div>
          </div>
          <div className="space-y-8">
            <div className="flex flex-wrap gap-1.5">
              <HeadingOne text="Helping Brands Dominate" />
              <HeadingOne text="Search Results" className="gradient-text" />
            </div>
            <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
              I help startups, local businesses, and e-commerce brands dominate
              search results and generate consistent organic leads using ethical
              and proven SEO strategies.
            </p>
            <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
              My approach is data-driven and results-oriented. I don't just
              focus on traffic; I focus on the traffic that converts into
              revenue for your business.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 dark:bg-white/10 hover:bg-white/10 dark:hover:bg-white/20 text-gray-900 dark:text-gray-50 rounded-full font-bold transition-all group"
            >
              Learn More About Me
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </MainContainer>
      </section>

      <Services />

      {/* Case Studies Preview */}
      <section className="py-12 bg-white dark:bg-gray-900/50 transition-colors duration-500">
        <MainContainer>
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 md:mb-16 mb-3">
            <div className="max-w-2xl space-y-4">
              <div className="flex items-center gap-1.5 flex-wrap">
                <HeadingOne text="Real Results." />
                <HeadingOne text="Real Growth." className="gradient-text" />
              </div>
              <p className="text-gray-700 dark:text-gray-300 text-lg">
                Check out how I've helped other businesses achieve massive
                growth through strategic SEO.
              </p>
            </div>
            <Link
              href="/case-studies"
              className="px-3 py-2 glass hover:bg-white/10 dark:hover:bg-white/20 text-gray-900 dark:text-gray-50 rounded-full font-bold transition-all flex items-center gap-2"
            >
              View All Case Studies
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "320% Organic Traffic Growth",
                icon: TrendingUp,
                color: "text-emerald-400",
              },
              {
                title: "25+ Keywords in Top 3",
                icon: Search,
                color: "text-brand-400",
              },
              {
                title: "4X Revenue Increase",
                icon: BarChart3,
                color: "text-amber-400",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="dark:glass p-4 bg-gray-50 rounded-[14px] space-y-6 hover:border-brand-500/30 group dark:bg-gray-800/30 transition-colors duration-500"
              >
                <div className="w-16 h-16 bg-white dark:bg-white/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <item.icon className={`${item.color} w-8 h-8`} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-50">
                  {item.title}
                </h3>
                <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                  Proven strategies that deliver measurable impact on business
                  bottom line.
                </p>
              </motion.div>
            ))}
          </div>
        </MainContainer>
      </section>

      <Process />
      <CTA />
    </div>
  );
};

export default Home;
