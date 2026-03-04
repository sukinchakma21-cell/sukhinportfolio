"use client";

import { cn } from "@/lib/utils";
import ThemeButton from "@/theme/ThemeButton";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import MainContainer from "./shared/container/MainContainer";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300  py-4",
        scrolled ? "glass py-3" : "bg-transparent",
        "bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white",
      )}
    >
      <MainContainer>
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Image
              className="w-30"
              src="/logo1.png"
              alt="Logo"
              width={300}
              height={300}
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-brand-400 dark:hover:text-brand-300",
                  "text-gray-900 dark:text-white",
                )}
              >
                {link.name}
              </Link>
            ))}

            <ThemeButton />

            <Link
              href="/contact"
              className="bg-brand-600 dark:bg-brand-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold
                         transition-all shadow-lg shadow-brand-600/20 active:scale-95"
            >
              Get Free Audit
            </Link>
          </div>
          <div className="md:hidden block gap-4">
            <ThemeButton />
            <button
              className="md:hidden p-2 text-gray-900 dark:text-white"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </MainContainer>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 border-t border-gray-300 dark:border-gray-700 p-6 md:hidden
                       flex flex-col gap-4 bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium py-2 hover:text-brand-400 dark:hover:text-brand-300"
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="bg-brand-600 dark:bg-brand-500 text-white px-6 py-3 rounded-xl text-center font-semibold mt-2"
            >
              Get Free Audit
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
