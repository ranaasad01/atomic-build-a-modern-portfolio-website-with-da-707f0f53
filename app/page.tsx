"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Code2 as Github, Briefcase as Linkedin, Mail, MessageCircle as Twitter, Star, Code2, Layers, Zap, Globe, Terminal, Sparkles, CheckCircle, ExternalLink, Heart } from 'lucide-react';
import { useTranslations } from "next-intl";
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/lib/motion";
import { APP_NAME, APP_TAGLINE, APP_EMAIL } from "@/lib/data";
import { useState } from "react";

// ─── Inline mock data ────────────────────────────────────────────────────────

const projects = [
  {
    id: "1",
    title: "Luminary Design System",
    description:
      "A comprehensive component library powering 12 production apps. Built with React, TypeScript, and Storybook. Ships with 80+ accessible components and a full theming engine.",
    tags: ["React", "TypeScript", "Storybook", "Radix UI"],
    image: "https://cdn.prod.website-files.com/5e60642a30fed6e8bad55789/5f374060a5fdcb0681140afc_LDC_meta-image-2.png",
    liveUrl: "https://luminary.design",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    id: "2",
    title: "Orbit Analytics Platform",
    description:
      "Real-time data visualization dashboard for SaaS companies. Processes 2M+ events per day with sub-second query performance using edge functions and streaming.",
    tags: ["Next.js", "Postgres", "Recharts", "Vercel Edge"],
    image: "https://erp.today/wp-content/uploads/2025/04/Orbit-Logo-HZ-CYMK-262x175-1.png",
    liveUrl: "https://orbitanalytics.io",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    id: "3",
    title: "Pulse AI Writing Tool",
    description:
      "AI-powered long-form writing assistant with context memory, tone controls, and one-click publishing to Notion, Ghost, and Medium.",
    tags: ["OpenAI", "Next.js", "Prisma", "Tailwind"],
    image: "https://resize.imagekit.co/lqMPSRGYC1GVEX2jinbiJQ42mJqIgpl8WwVLivKLsHc/h:300/dpr:2/bg:ffffff/plain/s3://betalist-production/8jx9rheid3i6c6f0h2sbwi725qdo",
    liveUrl: "https://usepulse.ai",
    featured: false,
  },
  {
    id: "4",
    title: "Beacon E-Commerce",
    description:
      "Headless storefront for a fashion brand doing $4M ARR. Custom checkout, loyalty program, and a 98/100 Lighthouse score.",
    tags: ["Shopify", "Next.js", "Sanity", "Stripe"],
    image: "https://beaconcommerce.co/wp-content/uploads/2023/03/beacon-commerce-logo.svg",
    liveUrl: "https://shopbeacon.co",
    featured: false,
  },
];

const skills = [
  { name: "React & Next.js", category: "Frontend", level: 98 },
  { name: "TypeScript", category: "Language", level: 95 },
  { name: "Node.js", category: "Backend", level: 88 },
  { name: "Tailwind CSS", category: "Styling", level: 97 },
  { name: "PostgreSQL", category: "Database", level: 82 },
  { name: "Figma", category: "Design", level: 85 },
  { name: "GraphQL", category: "API", level: 80 },
  { name: "AWS / Vercel", category: "Infra", level: 78 },
];

const experiences = [
  {
    role: "Senior Frontend Engineer",
    company: "Vercel",
    period: "2022 — Present",
    description:
      "Leading the design system team, shipping the component library used across all Vercel products. Mentoring 4 engineers and driving the migration from CRA to Next.js App Router.",
    highlights: [
      "Reduced bundle size by 42% across 3 flagship products",
      "Shipped 80+ accessible components to production",
      "Introduced visual regression testing, cutting UI bugs by 60%",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "Linear",
    period: "2020 — 2022",
    description:
      "Built core product features for the issue-tracking platform used by 10,000+ teams. Owned the real-time collaboration layer and keyboard-shortcut system.",
    highlights: [
      "Implemented real-time sync with 99.98% uptime",
      "Designed and shipped the keyboard shortcut engine",
      "Improved cold-start performance by 3x",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Framer",
    period: "2018 — 2020",
    description:
      "Contributed to the canvas rendering engine and built the component marketplace. Worked closely with design to ship pixel-perfect interactions.",
    highlights: [
      "Built the component marketplace from scratch",
      "Optimized canvas rendering for 60fps on low-end devices",
      "Shipped 15+ public-facing features",
    ],
  },
];

const testimonials = [
  {
    id: "t1",
    name: "Sarah Chen",
    role: "CTO at Orbit",
    avatar: "https://imageio.forbes.com/specials-images/imageserve/5c928fa04bbe6f52641ab341/0x0.jpg?format=jpg&crop=2124,2123,x980,y756,safe&height=416&width=416&fit=bounds",
    quote:
      "Alex delivered a dashboard that our entire data team loves. The attention to performance and accessibility was exceptional. Shipping with him again without hesitation.",
  },
  {
    id: "t2",
    name: "Marcus Webb",
    role: "Founder at Beacon",
    avatar: "https://static.www.nfl.com/image/private/t_headshot_desktop/league/aewahyauhdstskbbuq43",
    quote:
      "Our storefront went from a slow WooCommerce site to a 98 Lighthouse score in 8 weeks. Revenue is up 34% since launch. Best engineering investment we have made.",
  },
  {
    id: "t3",
    name: "Priya Nair",
    role: "Product Lead at Pulse",
    avatar: "https://media.licdn.com/dms/image/v2/D5622AQE3NpM1FP01Yg/feedshare-shrink_800/B56Zf4pvKcGUAg-/0/1752223383746?e=2147483647&v=beta&t=C11dC6M36dpAKpcbBRMtusPrnkgE-cNJfHc93ZNpFoQ",
    quote:
      "Alex has a rare ability to translate fuzzy product ideas into clean, working software. He pushed back on scope in the right places and shipped on time.",
  },
];

const stats = [
  { value: "6+", label: "Years of experience" },
  { value: "40+", label: "Projects shipped" },
  { value: "12", label: "Happy clients" },
  { value: "3M+", label: "Users reached" },
];

const services = [
  {
    icon: Layers,
    title: "Full-Stack Development",
    description:
      "End-to-end web applications built with Next.js, TypeScript, and modern backend services. From database schema to deployed product.",
  },
  {
    icon: Zap,
    title: "Performance Engineering",
    description:
      "Audits, optimizations, and architectural improvements that turn slow apps into fast ones. Core Web Vitals, bundle analysis, edge caching.",
  },
  {
    icon: Globe,
    title: "Design Systems",
    description:
      "Scalable component libraries with Storybook, Radix UI, and Tailwind. Consistent, accessible, and easy for any team to adopt.",
  },
  {
    icon: Terminal,
    title: "Technical Consulting",
    description:
      "Architecture reviews, tech-stack decisions, and engineering process improvements for teams that want to move faster with fewer bugs.",
  },
];

// ─── Reusable animated section wrapper ───────────────────────────────────────

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className={centered ? "text-center max-w-2xl mx-auto mb-16" : "max-w-xl mb-16"}
    >
      <motion.span
        variants={fadeIn}
        className="inline-block text-xs font-semibold uppercase tracking-widest text-purple-400 mb-4"
      >
        {eyebrow}
      </motion.span>
      <motion.h2
        variants={fadeInUp}
        className="text-3xl md:text-4xl font-display font-bold tracking-tight text-white text-balance mb-4"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeInUp}
          className="text-white/50 leading-relaxed text-pretty"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}

// ─── Page component ───────────────────────────────────────────────────────────

export default function HomePage() {
  const t = useTranslations();
  const shouldReduceMotion = useReducedMotion();
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const motionProps = (variants: Variants) =>
    shouldReduceMotion ? {} : { variants };

  return (
    <main className="bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-16"
      >
        {/* Background glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-purple-600/10 rounded-full blur-[120px]" />
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-indigo-600/8 rounded-full blur-[100px]" />
          {/* Subtle grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-32 grid md:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeIn} className="flex items-center gap-2 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                Available for new projects
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight text-balance leading-[1.05] mb-6"
            >
              I build{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">
                fast, beautiful
              </span>{" "}
              web products.
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-white/50 text-lg leading-relaxed text-pretty mb-8 max-w-md"
            >
              Hi, I&apos;m {APP_NAME} — a {APP_TAGLINE} with 6 years of
              experience turning complex ideas into polished, production-ready
              software.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap gap-4 mb-12"
            >
              <Link
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#projects")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-semibold text-sm transition-all duration-300 shadow-[0_0_24px_rgba(168,85,247,0.35)] hover:shadow-[0_0_36px_rgba(168,85,247,0.55)] hover:scale-[1.03]"
              >
                View my work
                <ArrowRight size={16} />
              </Link>
              <Link
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 text-white/70 hover:text-white hover:border-white/20 hover:bg-white/5 font-semibold text-sm transition-all duration-300"
              >
                Get in touch
              </Link>
            </motion.div>

            {/* Social links */}
            <motion.div variants={fadeIn} className="flex items-center gap-4">
              {[
                { icon: Github, href: "https://github.com", label: "GitHub" },
                {
                  icon: Twitter,
                  href: "https://twitter.com",
                  label: "Twitter",
                },
                {
                  icon: Linkedin,
                  href: "https://linkedin.com",
                  label: "LinkedIn",
                },
                { icon: Mail, href: `mailto:${APP_EMAIL}`, label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-purple-400 hover:border-purple-500/40 hover:bg-purple-500/10 transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: code card */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate="visible"
            className="hidden md:block"
          >
            <div className="relative">
              {/* Glow behind card */}
              <div className="absolute -inset-4 bg-purple-600/10 rounded-3xl blur-2xl" />
              <div className="relative rounded-2xl border border-white/8 bg-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.4),0_24px_64px_-16px_rgba(0,0,0,0.6)] overflow-hidden">
                {/* Terminal bar */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-[#0d0d0d]">
                  <span className="w-3 h-3 rounded-full bg-red-500/70" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <span className="w-3 h-3 rounded-full bg-green-500/70" />
                  <span className="ml-3 text-xs text-white/20 font-mono">
                    alex-mercer.tsx
                  </span>
                </div>
                {/* Code content */}
                <div className="p-6 font-mono text-sm leading-relaxed">
                  <div className="text-purple-400">
                    const{" "}
                    <span className="text-white">developer</span>
                    <span className="text-white/40"> = {"{"}</span>
                  </div>
                  <div className="pl-4 text-white/60">
                    name:{" "}
                    <span className="text-green-400">&quot;Alex Mercer&quot;</span>
                    ,
                  </div>
                  <div className="pl-4 text-white/60">
                    role:{" "}
                    <span className="text-green-400">
                      &quot;Creative Developer&quot;
                    </span>
                    ,
                  </div>
                  <div className="pl-4 text-white/60">
                    stack:{" "}
                    <span className="text-white/40">[</span>
                    <span className="text-yellow-400">
                      &quot;Next.js&quot;, &quot;TypeScript&quot;, &quot;Node&quot;
                    </span>
                    <span className="text-white/40">]</span>,
                  </div>
                  <div className="pl-4 text-white/60">
                    passion:{" "}
                    <span className="text-green-400">
                      &quot;great UX&quot;
                    </span>
                    ,
                  </div>
                  <div className="pl-4 text-white/60">
                    available:{" "}
                    <span className="text-purple-400">true</span>,
                  </div>
                  <div className="text-white/40">{"}"}</div>
                  <div className="mt-4 text-white/20">
                    {/* cursor blink */}
                    <span className="inline-block w-2 h-4 bg-purple-400 animate-pulse align-middle" />
                  </div>
                </div>
              </div>

              {/* Floating stat chips */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 px-3 py-2 rounded-xl bg-[#1a1a1a] border border-white/8 shadow-[0_8px_24px_rgba(0,0,0,0.4)] text-xs font-semibold text-white/80 flex items-center gap-2"
              >
                <Star size={12} className="text-yellow-400 fill-yellow-400" />
                40+ projects shipped
              </motion.div>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute -bottom-4 -left-4 px-3 py-2 rounded-xl bg-[#1a1a1a] border border-white/8 shadow-[0_8px_24px_rgba(0,0,0,0.4)] text-xs font-semibold text-white/80 flex items-center gap-2"
              >
                <Heart size={12} className="text-red-400 fill-red-400" />
                12 happy clients
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-white/20 text-xs tracking-widest uppercase">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent"
          />
        </motion.div>
      </section>

      {/* ── STATS BAND ───────────────────────────────────────────────────── */}
      <section className="border-y border-white/5 bg-[#0d0d0d]">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={scaleIn}
              className="text-center"
            >
              <div className="text-4xl font-display font-bold text-white tracking-tight mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-white/40">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────────────────── */}
      <section id="about" className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Image side */}
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] max-w-sm mx-auto md:mx-0">
                <img
                  src="https://vignette.wikia.nocookie.net/non-aliencreatures/images/e/e4/Alex_Mercer.jpg/revision/latest?cb=20110203194041"
                  alt="Alex Mercer, Creative Developer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 via-transparent to-transparent" />
              </div>
              {/* Experience badge */}
              <div className="absolute bottom-6 right-0 md:-right-6 px-4 py-3 rounded-xl bg-[#1a1a1a] border border-white/8 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
                <div className="text-2xl font-bold text-white">6+</div>
                <div className="text-xs text-white/40">Years building</div>
              </div>
            </motion.div>

            {/* Copy side */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.span
                variants={fadeIn}
                className="inline-block text-xs font-semibold uppercase tracking-widest text-purple-400 mb-4"
              >
                About me
              </motion.span>
              <motion.h2
                variants={fadeInUp}
                className="text-3xl md:text-4xl font-display font-bold tracking-tight text-white text-balance mb-6"
              >
                Crafting software that people actually enjoy using.
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                className="text-white/50 leading-relaxed mb-4 text-pretty"
              >
                I started writing code at 16 and never stopped. Over the past 6
                years I&apos;ve worked with early-stage startups and
                growth-stage companies, helping them ship products that are fast,
                accessible, and genuinely delightful.
              </motion.p>
              <motion.p
                variants={fadeInUp}
                className="text-white/50 leading-relaxed mb-8 text-pretty"
              >
                My sweet spot is the intersection of engineering and design. I
                care deeply about the details — the micro-interaction that makes
                a form feel alive, the 200ms that separates a good app from a
                great one, the component API that a team will still love in two
                years.
              </motion.p>

              {/* Services grid */}
              <motion.div
                variants={staggerContainer}
                className="grid grid-cols-2 gap-3"
              >
                {services.map((service) => (
                  <motion.div
                    key={service.title}
                    variants={scaleIn}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 rounded-xl bg-white/[0.03] border border-white/6 hover:border-purple-500/20 hover:bg-purple-500/5 transition-all duration-300"
                  >
                    <service.icon
                      size={18}
                      className="text-purple-400 mb-2"
                    />
                    <div className="text-sm font-semibold text-white mb-1">
                      {service.title}
                    </div>
                    <div className="text-xs text-white/40 leading-relaxed">
                      {service.description}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ─────────────────────────────────────────────────────── */}
      <section id="projects" className="py-24 md:py-32 bg-[#0d0d0d]">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader
            eyebrow="Selected work"
            title="Projects I'm proud of."
            subtitle="A curated selection of products I've built or led. Each one taught me something new."
          />

          {/* Featured projects — large */}
          <div className="space-y-6 mb-6">
            {projects
              .filter((p) => p.featured)
              .map((project, i) => (
                <motion.article
                  key={project.id}
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  whileHover={{ y: -2 }}
                  className="group grid md:grid-cols-2 gap-0 rounded-2xl border border-white/6 bg-[#111111] overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.3),0_16px_48px_-12px_rgba(0,0,0,0.5)] hover:border-purple-500/20 transition-all duration-300"
                >
                  {/* Image */}
                  <div
                    className={`relative overflow-hidden aspect-video md:aspect-auto ${
                      i % 2 === 1 ? "md:order-2" : ""
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/20 to-transparent" />
                  </div>

                  {/* Content */}
                  <div
                    className={`p-8 md:p-10 flex flex-col justify-center ${
                      i % 2 === 1 ? "md:order-1" : ""
                    }`}
                  >
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-2xl font-display font-bold text-white tracking-tight mb-3">
                      {project.title}
                    </h3>
                    <p className="text-white/50 leading-relaxed mb-6 text-pretty">
                      {project.description}
                    </p>
                    <div className="flex gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-400 hover:text-purple-300 transition-colors duration-200"
                        >
                          <ExternalLink size={14} />
                          Live site
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/40 hover:text-white/70 transition-colors duration-200"
                        >
                          <Github size={14} />
                          Source
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
          </div>

          {/* Smaller projects — 2-col grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid md:grid-cols-2 gap-6"
          >
            {projects
              .filter((p) => !p.featured)
              .map((project) => (
                <motion.article
                  key={project.id}
                  variants={scaleIn}
                  whileHover={{ y: -3 }}
                  className="group rounded-2xl border border-white/6 bg-[#111111] overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.3),0_8px_24px_-8px_rgba(0,0,0,0.4)] hover:border-purple-500/20 transition-all duration-300"
                >
                  <div className="relative overflow-hidden aspect-video">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-full bg-white/5 border border-white/8 text-white/50 text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-lg font-display font-bold text-white tracking-tight mb-2">
                      {project.title}
                    </h3>
                    <p className="text-white/40 text-sm leading-relaxed mb-4 text-pretty">
                      {project.description}
                    </p>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-400 hover:text-purple-300 transition-colors duration-200"
                      >
                        <ExternalLink size={14} />
                        View project
                      </a>
                    )}
                  </div>
                </motion.article>
              ))}
          </motion.div>
        </div>
      </section>

      {/* ── SKILLS ───────────────────────────────────────────────────────── */}
      <section id="skills" className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Skills bars */}
            <div>
              <SectionHeader
                eyebrow="Skills"
                title="Tools I reach for every day."
                subtitle="Proficiency built through years of shipping real products, not just tutorials."
              />
              <div className="space-y-5">
                {skills.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white">
                          {skill.name}
                        </span>
                        <span className="text-xs text-white/30 px-2 py-0.5 rounded-full bg-white/5">
                          {skill.category}
                        </span>
                      </div>
                      <span className="text-xs text-white/40 font-mono">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1,
                          delay: i * 0.08,
                          ease: "easeOut",
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-purple-600 to-indigo-500"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Experience timeline */}
            <div>
              <motion.span
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="inline-block text-xs font-semibold uppercase tracking-widest text-purple-400 mb-4"
              >
                Experience
              </motion.span>
              <motion.h2
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-display font-bold tracking-tight text-white text-balance mb-12"
              >
                Where I&apos;ve worked.
              </motion.h2>

              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-4 top-2 bottom-2 w-px bg-white/8" />

                <div className="space-y-10">
                  {experiences.map((exp, i) => (
                    <motion.div
                      key={exp.company}
                      variants={fadeInUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ delay: i * 0.1 }}
                      className="relative pl-12"
                    >
                      {/* Dot */}
                      <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-[#1a1a1a] border border-white/10 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-purple-500" />
                      </div>

                      <div className="flex flex-wrap items-baseline gap-2 mb-1">
                        <h3 className="text-base font-bold text-white">
                          {exp.role}
                        </h3>
                        <span className="text-purple-400 text-sm font-semibold">
                          @ {exp.company}
                        </span>
                      </div>
                      <div className="text-xs text-white/30 font-mono mb-3">
                        {exp.period}
                      </div>
                      <p className="text-white/50 text-sm leading-relaxed mb-3 text-pretty">
                        {exp.description}
                      </p>
                      <ul className="space-y-1.5">
                        {exp.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2 text-sm text-white/40"
                          >
                            <CheckCircle
                              size={13}
                              className="text-purple-500 mt-0.5 shrink-0"
                            />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-[#0d0d0d] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-purple-600/6 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-6">
          <SectionHeader
            eyebrow="Testimonials"
            title="What clients say."
            subtitle="I let the work speak, but these kind words mean a lot."
            centered
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid md:grid-cols-3 gap-6"
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                variants={scaleIn}
                whileHover={{ y: -4, scale: 1.01 }}
                className={`p-6 rounded-2xl border border-white/6 bg-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.3),0_8px_24px_-8px_rgba(0,0,0,0.4)] transition-all duration-300 ${
                  i === 1 ? "md:mt-6" : ""
                }`}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, si) => (
                    <Star
                      key={si}
                      size={13}
                      className="text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-white/60 text-sm leading-relaxed mb-6 text-pretty">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-9 h-9 rounded-full object-cover ring-1 ring-white/10"
                  />
                  <div>
                    <div className="text-sm font-semibold text-white">
                      {t.name}
                    </div>
                    <div className="text-xs text-white/40">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────────────────── */}
      <section id="contact" className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Left: copy */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.span
                variants={fadeIn}
                className="inline-block text-xs font-semibold uppercase tracking-widest text-purple-400 mb-4"
              >
                Contact
              </motion.span>
              <motion.h2
                variants={fadeInUp}
                className="text-3xl md:text-4xl font-display font-bold tracking-tight text-white text-balance mb-6"
              >
                Let&apos;s build something great together.
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                className="text-white/50 leading-relaxed mb-8 text-pretty"
              >
                I&apos;m currently open to new projects, consulting work, and
                full-time opportunities. If you have an idea or a problem worth
                solving, I&apos;d love to hear about it.
              </motion.p>

              <motion.div variants={fadeInUp} className="space-y-4">
                <a
                  href={`mailto:${APP_EMAIL}`}
                  className="flex items-center gap-3 text-white/60 hover:text-purple-400 transition-colors duration-200 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center group-hover:border-purple-500/30 group-hover:bg-purple-500/10 transition-all duration-200">
                    <Mail size={16} />
                  </div>
                  <span className="text-sm font-medium">{APP_EMAIL}</span>
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/60 hover:text-purple-400 transition-colors duration-200 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center group-hover:border-purple-500/30 group-hover:bg-purple-500/10 transition-all duration-200">
                    <Twitter size={16} />
                  </div>
                  <span className="text-sm font-medium">@alexmercer_dev</span>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/60 hover:text-purple-400 transition-colors duration-200 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center group-hover:border-purple-500/30 group-hover:bg-purple-500/10 transition-all duration-200">
                    <Linkedin size={16} />
                  </div>
                  <span className="text-sm font-medium">
                    linkedin.com/in/alexmercer
                  </span>
                </a>
              </motion.div>
            </motion.div>

            {/* Right: form */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              {submitted ? (
                <motion.div
                  variants={scaleIn}
                  initial="hidden"
                  animate="visible"
                  className="p-10 rounded-2xl border border-purple-500/20 bg-purple-500/5 text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={28} className="text-purple-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    Message sent!
                  </h3>
                  <p className="text-white/50 text-sm">
                    Thanks for reaching out. I&apos;ll get back to you within 24
                    hours.
                  </p>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="p-8 rounded-2xl border border-white/6 bg-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.3),0_16px_48px_-12px_rgba(0,0,0,0.5)] space-y-5"
                >
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/8 text-white placeholder-white/20 text-sm focus:outline-none focus:border-purple-500/50 focus:bg-purple-500/5 transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/8 text-white placeholder-white/20 text-sm focus:outline-none focus:border-purple-500/50 focus:bg-purple-500/5 transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold text-white/40 uppercase tracking-wider mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          message: e.target.value,
                        }))
                      }
                      placeholder="Tell me about your project..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/8 text-white placeholder-white/20 text-sm focus:outline-none focus:border-purple-500/50 focus:bg-purple-500/5 transition-all duration-200 resize-none"
                    />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-sm transition-all duration-300 shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_32px_rgba(168,85,247,0.5)] flex items-center justify-center gap-2"
                  >
                    <Sparkles size={15} />
                    Send message
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA BAND ───────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0d0d0d] border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-purple-600/8 rounded-full blur-[80px]" />
        </div>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="relative max-w-3xl mx-auto px-6 text-center"
        >
          <motion.div variants={fadeIn} className="flex justify-center mb-4">
            <Code2 size={32} className="text-purple-400" />
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl font-display font-bold tracking-tight text-white text-balance mb-4"
          >
            Ready to ship something remarkable?
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-white/40 leading-relaxed mb-8 text-pretty"
          >
            Whether you need a full product built from scratch or a performance
            overhaul of an existing app, I&apos;m here for it.
          </motion.p>
          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-semibold text-sm transition-all duration-300 shadow-[0_0_24px_rgba(168,85,247,0.35)] hover:shadow-[0_0_40px_rgba(168,85,247,0.55)] hover:scale-[1.03]"
            >
              Start a conversation
              <ArrowRight size={16} />
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/10 text-white/60 hover:text-white hover:border-white/20 hover:bg-white/5 font-semibold text-sm transition-all duration-300"
            >
              <Github size={16} />
              Browse GitHub
            </a>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}