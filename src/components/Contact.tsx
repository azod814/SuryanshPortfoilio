"use client";

import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  Send,
} from "lucide-react";
import { personalInfo } from "@/data/portfolioData";

export default function Contact() {
  const socialLinks = [
    {
      name: "GitHub",
      href: personalInfo.socials.github,
      icon: Github,
      external: true,
    },
    ...(personalInfo.socials.linkedin !== "YOUR_LINKEDIN_LINK"
      ? [
          {
            name: "LinkedIn",
            href: personalInfo.socials.linkedin,
            icon: Linkedin,
            external: true,
          },
        ]
      : []),
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#030712] px-6 py-24 sm:py-28 lg:py-32"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-500/[0.05] blur-[140px]" />

        <motion.div
          animate={{
            y: [0, -15, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-blue-500/[0.06] blur-[120px]"
        />

        <motion.div
          animate={{
            y: [0, 15, 0],
            x: [0, -10, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-32 top-10 h-80 w-80 rounded-full bg-cyan-500/[0.06] blur-[120px]"
        />
      </div>

      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
            scale: 0.98,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="group relative overflow-hidden rounded-[2rem] border border-cyan-500/20 bg-gradient-to-br from-cyan-950/30 via-[#050912] to-blue-950/20 p-6 shadow-[0_0_80px_rgba(6,182,212,0.08)] sm:p-10 lg:p-14"
        >
          {/* Animated Border Glow */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent opacity-70" />

          {/* Background Glows */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl transition duration-700 group-hover:bg-cyan-500/20" />

          <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl transition duration-700 group-hover:bg-blue-500/15" />

          <div className="relative text-center">
            {/* Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.15,
                duration: 0.4,
                ease: "easeOut",
              }}
              className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300 shadow-[0_0_30px_rgba(34,211,238,0.08)]"
            >
              <Send size={22} />
            </motion.div>

            {/* Section Label */}
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-cyan-400">
              05 / Contact
            </p>

            {/* Heading */}
            <h2 className="mt-5 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
              Let&apos;s Build Something
              <span className="block bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                Interesting.
              </span>
            </h2>

            {/* Description */}
            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
              Have a project, idea or opportunity? Feel free to connect with me.
              Whether it&apos;s cybersecurity, development or creative work,
              let&apos;s build something meaningful together.
            </p>

            {/* Main Email Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.25,
                duration: 0.45,
                ease: "easeOut",
              }}
              className="mt-9"
            >
              <a
                href={`mailto:${personalInfo.socials.email}`}
                className="group/email inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-6 py-3.5 font-bold text-[#020408] shadow-lg shadow-cyan-500/10 transition-all duration-200 hover:-translate-y-1 hover:shadow-cyan-400/20"
              >
                <Mail size={18} />

                <span>Email Me</span>

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-200 group-hover/email:-translate-y-1 group-hover/email:translate-x-1"
                />
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.35,
                duration: 0.45,
                ease: "easeOut",
              }}
              className="mt-5 flex flex-wrap justify-center gap-3"
            >
              {socialLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noreferrer" : undefined}
                    className="group/link flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-5 py-3 text-sm font-semibold text-zinc-300 backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-cyan-400/[0.08] hover:text-cyan-300"
                  >
                    <Icon
                      size={17}
                      className="transition-transform duration-200 group-hover/link:scale-110"
                    />

                    {link.name}

                    <ArrowUpRight
                      size={14}
                      className="text-zinc-600 transition-all duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-cyan-400"
                    />
                  </a>
                );
              })}
            </motion.div>

            {/* Email */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.45,
                duration: 0.4,
              }}
              className="mt-8"
            >
              <a
                href={`mailto:${personalInfo.socials.email}`}
                className="text-sm text-zinc-600 transition-colors duration-200 hover:text-cyan-400"
              >
                {personalInfo.socials.email}
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}