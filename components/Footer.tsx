"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Code2 as Github, MessageCircle as Twitter, Briefcase as Linkedin, Mail, ArrowUp } from 'lucide-react';
import { navLinks, APP_NAME, APP_TAGLINE, APP_EMAIL } from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { useTranslations } from "next-intl";

const socials = [
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Mail, href: `mailto:${APP_EMAIL}`, label: "Email" },
];

export default function Footer() {
  const t = useTranslations();
  const pathname = usePathname();

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (pathname === "/" && href.startsWith("#")) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const resolveHref = (href: string) => {
    if (href.startsWith("#")) {
      return pathname === "/" ? href : "/" + href;
    }
    return href;
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/5 bg-[#0a0a0a]">
      {/* Subtle glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="max-w-6xl mx-auto px-6 py-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <motion.div variants={fadeInUp} className="md:col-span-1">
            <Link
              href="/"
              className="inline-block font-display text-xl font-bold tracking-tight text-white mb-3"
            >
              <span className="text-purple-500">{"{"}</span>
              {APP_NAME}
              <span className="text-purple-500">{"}"}</span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              {t("footer.tagline", { fallback: APP_TAGLINE + ". Building things that matter with code and craft." })}
            </p>
          </motion.div>

          {/* Nav links */}
          <motion.div variants={fadeInUp}>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-4">
              {t("footer.navigation", { fallback: "Navigation" })}
            </p>
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={resolveHref(link.href)}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="text-sm text-white/50 hover:text-purple-400 transition-colors duration-200"
                  >
                    {t(`nav.${link.label.toLowerCase()}`, {
                      fallback: link.label,
                    })}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Socials + contact */}
          <motion.div variants={fadeInUp}>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-4">
              {t("footer.connect", { fallback: "Connect" })}
            </p>
            <div className="flex gap-3 mb-6">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-white/50 hover:text-purple-400 hover:bg-purple-500/10 hover:border-purple-500/30 transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
            <a
              href={`mailto:${APP_EMAIL}`}
              className="text-sm text-white/50 hover:text-purple-400 transition-colors duration-200"
            >
              {APP_EMAIL}
            </a>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          variants={fadeInUp}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5"
        >
          <p className="text-xs text-white/25">
            {t("footer.copyright", {
              fallback: `© ${new Date().getFullYear()} ${APP_NAME}. All rights reserved.`,
            })}
          </p>
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-xs text-white/30 hover:text-purple-400 transition-colors duration-200"
            aria-label="Back to top"
          >
            {t("footer.backToTop", { fallback: "Back to top" })}
            <span className="w-6 h-6 rounded-full border border-white/10 group-hover:border-purple-500/40 flex items-center justify-center transition-all duration-200">
              <ArrowUp size={12} />
            </span>
          </button>
        </motion.div>
      </motion.div>
    </footer>
  );
}