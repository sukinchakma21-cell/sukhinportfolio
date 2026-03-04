"use client";
import { motion } from "motion/react";
import {
  Mail,
  Phone,
  MessageSquare,
  Send,
  CheckCircle2,
  Linkedin,
  Twitter,
  Facebook,
  ArrowRight,
} from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import MainContainer from "@/components/shared/container/MainContainer";

export default function ContactPageComponent() {
  return (
    <div className="pt-32 theme">
      <SEOHead
        title="Contact Sukhin Chakma | Get Your Free SEO Audit Today"
        description="Ready to rank higher, get more traffic & increase sales? Contact professional SEO expert Sukhin Chakma for a free consultation."
      />

      <section className="">
        <MainContainer>
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-12">
              <div className="space-y-6">
                <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">
                  Let’s Grow Your{" "}
                  <span className="gradient-text">Business</span> 🚀
                </h1>
                <p className="text-xl leading-relaxed">
                  Ready to rank higher, get more traffic & increase sales? I’m
                  here to help you dominate search results.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() =>
                      document
                        .getElementById("contact-form")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="px-8 py-4 bg-brand-600 hover:bg-brand-700  rounded-full font-bold text-lg transition-all shadow-xl shadow-brand-600/25 flex items-center gap-2 group"
                  >
                    Get Free SEO Audit
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-brand-600/20 rounded-2xl flex items-center justify-center shrink-0">
                    <Mail className="text-brand-400 w-7 h-7" />
                  </div>
                  <div>
                    <p className="font-bold text-lg">Email</p>
                    <p className="">sukinchakma21@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-emerald-600/20 rounded-2xl flex items-center justify-center shrink-0">
                    <Phone className="text-emerald-400 w-7 h-7" />
                  </div>
                  <div>
                    <p className=" font-bold text-lg">WhatsApp / Call</p>
                    <p className="">+880 1571238617</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-indigo-600/20 rounded-2xl flex items-center justify-center shrink-0">
                    <MessageSquare className="text-indigo-400 w-7 h-7" />
                  </div>
                  <div>
                    <p className=" font-bold text-lg">Free Consultation</p>
                    <p className="">Book a 30-min strategy call</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <p className=" font-bold uppercase tracking-widest text-xs">
                  Follow Me
                </p>
                <div className="flex gap-4">
                  {[
                    {
                      Icon: Linkedin,
                      href: "https://linkedin.com/in/sukhin-chakma",
                    },
                    {
                      Icon: Twitter,
                      href: "https://twitter.com/sukhin_chakma",
                    },
                    {
                      Icon: Facebook,
                      href: "https://facebook.com/sukhin.chakma",
                    },
                  ].map(({ Icon, href }, i) => (
                    <a
                      key={i}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-2xl glass flex items-center justify-center  hover:text-brand-400 hover:border-brand-400/30 transition-all"
                    >
                      <Icon size={20} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <motion.div
              id="contact-form"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass p-8 md:p-12 rounded-[3rem] border-brand-500/20 shadow-2xl relative"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-600/10 blur-3xl -mr-16 -mt-16" />

              <form
                className="space-y-6 relative z-10"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-300 uppercase tracking-wider">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4  focus:border-brand-500 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-300 uppercase tracking-wider">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4  focus:border-brand-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-300 uppercase tracking-wider">
                    Website URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://yourwebsite.com"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4  focus:border-brand-500 outline-none transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-300 uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    placeholder="How can I help you grow your business?"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4  focus:border-brand-500 outline-none transition-all min-h-[150px] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-5 bg-brand-600 hover:bg-brand-700  rounded-xl font-bold text-lg transition-all shadow-xl shadow-brand-600/25 flex items-center justify-center gap-3 group"
                >
                  Get Free SEO Audit
                  <Send className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform w-5 h-5" />
                </button>

                <div className="flex items-center justify-center gap-4 text-xs text-slate-500 pt-4">
                  <div className="flex items-center gap-1">
                    <CheckCircle2 size={14} className="text-emerald-500" />
                    Secure & Confidential
                  </div>
                  <div className="w-1 h-1 bg-slate-700 rounded-full" />
                  <div className="flex items-center gap-1">
                    <CheckCircle2 size={14} className="text-emerald-500" />
                    No Spam Guaranteed
                  </div>
                </div>
              </form>
            </motion.div>
          </div>
        </MainContainer>
      </section>
    </div>
  );
}
