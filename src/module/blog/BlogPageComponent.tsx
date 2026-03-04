"use client";
import { CTA } from "@/components/CTA";
import { SEOHead } from "@/components/SEOHead";
import MainContainer from "@/components/shared/container/MainContainer";
import { ArrowRight, Calendar, User } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";

const posts = [
  {
    title: "How to Rank a Website on Google in 2025",
    excerpt:
      "Discover the latest SEO strategies that are working right now to boost your rankings and traffic.",
    date: "Feb 20, 2026",
    author: "Sukhin Chakma",
    category: "SEO Strategy",
    image: "https://picsum.photos/seed/blog1/800/600",
  },
  {
    title: "Best SEO Strategies for 2025: A Complete Guide",
    excerpt:
      "From technical SEO to AI-powered search optimization, here is what you need to know.",
    date: "Feb 15, 2026",
    author: "Sukhin Chakma",
    category: "Digital Marketing",
    image: "https://picsum.photos/seed/blog2/800/600",
  },
  {
    title: "Shopify SEO Guide: Dominate E-Commerce Search",
    excerpt:
      "Learn how to optimize your Shopify store for maximum visibility and sales.",
    date: "Feb 10, 2026",
    author: "Sukhin Chakma",
    category: "E-Commerce",
    image: "https://picsum.photos/seed/blog3/800/600",
  },
  {
    title: "Local SEO Checklist for Small Businesses",
    excerpt:
      "A step-by-step guide to ranking your business in local search results and Google Maps.",
    date: "Feb 05, 2026",
    author: "Sukhin Chakma",
    category: "Local SEO",
    image: "https://picsum.photos/seed/blog4/800/600",
  },
  {
    title: "On-Page SEO Optimization Guide",
    excerpt:
      "Master the art of on-page optimization to improve your search engine rankings.",
    date: "Jan 30, 2026",
    author: "Sukhin Chakma",
    category: "On-Page SEO",
    image: "https://picsum.photos/seed/blog5/800/600",
  },
];

export default function BlogPageComponent() {
  return (
    <div className="pt-32 theme">
      <SEOHead
        title="SEO & Digital Marketing Insights | Sukhin Chakma Blog"
        description="Read the latest insights and guides on SEO, digital marketing, and growth strategies from Sukhin Chakma."
      />

      <section className="">
        <MainContainer className=" text-center space-y-6">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold leading-tight">
            SEO & Digital{" "}
            <span className="gradient-text">Marketing Insights</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Stay ahead of the curve with the latest SEO strategies, tips, and
            industry updates.
          </p>
        </MainContainer>
      </section>

      <section className="py-12  dark:bg-slate-900/50 ">
        <MainContainer>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {posts.map((post, i) => (
              <motion.article
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="dark:glass  bg-gray-100 dark:bg-gray-800 rounded-3xl md:rounded-[2.5rem] overflow-hidden flex flex-col hover:border-brand-500/30 transition-all group"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 md:px-4 md:py-1.5 bg-brand-600 text-[10px] font-bold rounded-full uppercase tracking-widest">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 md:p-8 flex flex-col grow space-y-4">
                  <div className="flex items-center gap-4 text-[10px] md:text-xs text-slate-500 font-medium">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} className="text-brand-400" />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <User size={14} className="text-brand-400" />
                      {post.author}
                    </div>
                  </div>

                  <h3 className="text-xl md:text-2xl font-display font-bold group-hover:text-brand-400 transition-colors leading-tight">
                    {post.title}
                  </h3>

                  <p className="text-sm leading-relaxed grow">
                    {post.excerpt}
                  </p>

                  <div className="pt-6 border-t border-white/5">
                    <Link
                      href="/blog"
                      className="inline-flex items-center gap-2 font-bold text-sm group/link"
                    >
                      Read Full Article
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform text-brand-400" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-16 flex justify-center">
            <button className="px-8 py-4 glass hover:bg-white/10 rounded-full font-bold transition-all flex items-center gap-2">
              Load More Articles
            </button>
          </div>
        </MainContainer>
      </section>

      <CTA />
    </div>
  );
}
