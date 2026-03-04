import { ArrowRight, Mail, MessageSquare, Rocket } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import React from 'react';
import MainContainer from './shared/container/MainContainer';

export const CTA: React.FC = () => {
  return (
    <section className="py-12 relative dark:text-gray-50 text-gray-800">
      <MainContainer className="max-w-5xl mx-auto relative">
        <div className="absolute inset-0 bg-brand-600/20 blur-[100px] -z-10 rounded-full" />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass p-12 md:p-20 rounded-[3rem] text-center space-y-8 relative overflow-hidden border-brand-500/20"
        >
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -ml-32 -mb-32" />

          <div className="inline-flex p-4 bg-brand-600/20 rounded-2xl mb-4">
            <Rocket className="text-brand-400 w-10 h-10" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-6xl font-display font-bold leading-tight">
            Let’s Grow Your <span className="gradient-text">Business</span> 🚀
          </h2>
          
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Ready to rank higher, get more traffic & increase sales? Get your free SEO audit today and start your journey to the top of search results.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href="/contact"
              className="px-8 md:px-10 py-4 md:py-5 bg-brand-600 hover:bg-brand-700 text-white rounded-full font-bold text-lg md:text-xl transition-all shadow-2xl shadow-brand-600/30 flex items-center justify-center gap-3 group"
            >
              Get Free SEO Audit
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="px-8 md:px-10 py-4 md:py-5 glass hover:bg-white/10 rounded-full font-bold text-lg md:text-xl transition-all flex items-center justify-center gap-3"
            >
              <MessageSquare className="w-5 h-5 md:w-6 md:h-6" />
              Book Consultation
            </Link>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-slate-400 text-sm font-medium">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-brand-400" />
              sukinchakma21@gmail.com
            </div>
            <div className="hidden sm:block w-1 h-1 bg-slate-700 rounded-full" />
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              Response within 24 hours
            </div>
          </div>
        </motion.div>
      </MainContainer>
    </section>
  );
};
