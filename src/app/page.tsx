"use client";

import { motion } from "framer-motion";

import Hero3D from "@/components/Hero3D";
import Skills3D from "@/components/Skills3D";
import Projects3D from "@/components/Projects3D";
import Designs3D from "@/components/Designs3D";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";

import { personalInfo } from "@/data/portfolioData";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#020408] text-white">
      {/* GLOBAL BACKGROUND */}
      <div className="cyber-grid pointer-events-none fixed inset-0 z-0 opacity-30" />

      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_50%_0%,rgba(6,182,212,0.12),transparent_35%)]" />

      {/* ================= HERO ================= */}
      <div className="relative z-10">
        <Hero3D />
      </div>

      {/* ================= ABOUT ================= */}
      <section
        id="about"
        className="relative z-10 overflow-hidden border-y border-white/5 bg-white/[0.015] px-6 py-24 sm:py-28 lg:py-32"
      >
        {/* Background glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/[0.035] blur-[130px]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="text-sm font-bold tracking-[0.3em] text-cyan-400">
              01 / ABOUT ME
            </p>

            <h2 className="mt-5 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
              More Than Just
              <span className="block bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                Writing Code.
              </span>
            </h2>

            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{
                delay: 0.2,
                duration: 0.8,
                ease: "easeOut",
              }}
              className="mt-7 h-px max-w-sm bg-gradient-to-r from-cyan-400 via-cyan-400/40 to-transparent"
            />

            <p className="mt-7 max-w-md text-sm leading-7 text-zinc-500 sm:text-base">
              Technology, creativity and curiosity come together in everything
              I build. I&apos;m always learning, experimenting and turning
              ideas into practical digital experiences.
            </p>
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.65,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            {/* Main glass container */}
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#07111d]/60 p-6 backdrop-blur-xl sm:p-8">
              {/* Small top glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-cyan-400/10 blur-[70px]" />

              <div className="relative space-y-5 text-base leading-8 text-zinc-400">
                <p>
                  I&apos;m passionate about cybersecurity, technology and
                  creative problem-solving. I enjoy understanding how systems
                  work, identifying weaknesses and building useful projects.
                </p>

                <p>
                  Alongside technology, I also have experience in graphic
                  design, thumbnail making, video editing and cinematic content
                  creation. That combination helps me approach technical
                  projects with both logic and creativity.
                </p>
              </div>

              {/* ================= STATS ================= */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                
                {/* Creative Experience */}
                <motion.div
                  whileHover={{
                    y: -5,
                    scale: 1.02,
                  }}
                  transition={{
                    duration: 0.2,
                    ease: "easeOut",
                  }}
                  className="group relative overflow-hidden rounded-2xl border border-cyan-400/15 bg-cyan-400/[0.04] p-5 transition-colors hover:border-cyan-400/40"
                >
                  <div className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full bg-cyan-400/10 blur-2xl transition-all duration-300 group-hover:bg-cyan-400/20" />

                  <p className="relative text-4xl font-black tracking-tight text-cyan-400">
                    3+
                  </p>

                  <p className="relative mt-2 text-sm leading-6 text-zinc-500">
                    Years of Creative
                    <br />
                    Experience
                  </p>
                </motion.div>

                {/* BCA COMPLETE */}
                <motion.div
                  whileHover={{
                    y: -5,
                    scale: 1.02,
                  }}
                  transition={{
                    duration: 0.2,
                    ease: "easeOut",
                  }}
                  className="group relative overflow-hidden rounded-2xl border border-blue-400/15 bg-blue-400/[0.04] p-5 transition-colors hover:border-blue-400/40"
                >
                  <div className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full bg-blue-400/10 blur-2xl transition-all duration-300 group-hover:bg-blue-400/20" />

                  <p className="relative text-3xl font-black tracking-tight text-blue-400">
                    BCA
                  </p>

                  <p className="relative mt-2 text-sm leading-6 text-zinc-500">
                    Completed
                    <br />
                    Graduate
                  </p>
                </motion.div>

                {/* MCA 1ST YEAR */}
                <motion.div
                  whileHover={{
                    y: -5,
                    scale: 1.02,
                  }}
                  transition={{
                    duration: 0.2,
                    ease: "easeOut",
                  }}
                  className="group relative overflow-hidden rounded-2xl border border-purple-400/15 bg-purple-400/[0.04] p-5 transition-colors hover:border-purple-400/40"
                >
                  <div className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full bg-purple-400/10 blur-2xl transition-all duration-300 group-hover:bg-purple-400/20" />

                  <p className="relative text-3xl font-black tracking-tight text-purple-400">
                    MCA
                  </p>

                  <p className="relative mt-2 text-sm leading-6 text-zinc-500">
                    1st Year
                    <br />
                    Student
                  </p>
                </motion.div>
              </div>
            </div>

            {/* Floating decoration */}
            <motion.div
              animate={{
                y: [0, -7, 0],
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-3 -top-3 hidden h-10 w-10 rounded-xl border border-cyan-400/20 bg-[#07111d]/80 backdrop-blur-xl sm:block"
            />

            <motion.div
              animate={{
                y: [0, 8, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-3 -left-3 hidden h-8 w-8 rounded-full border border-blue-400/20 bg-blue-400/10 sm:block"
            />
          </motion.div>
        </div>
      </section>

      {/* ================= SKILLS ================= */}
      <div className="relative z-10">
        <Skills3D />
      </div>

      {/* ================= PROJECTS ================= */}
      <div className="relative z-10">
        <Projects3D />
      </div>

      {/* ================= DESIGNS ================= */}
      <div className="relative z-10">
        <Designs3D />
      </div>

      {/* ================= CERTIFICATES ================= */}
      <div className="relative z-10">
        <Certificates />
      </div>

      {/* ================= CONTACT ================= */}
      <div className="relative z-10">
        <Contact />
      </div>

      {/* ================= FOOTER ================= */}
      <footer className="relative z-10 border-t border-white/5 px-6 py-8 text-center text-sm text-zinc-600">
        © {new Date().getFullYear()} {personalInfo.name}. Built with
        curiosity, code & creativity.
      </footer>
    </main>
  );
}
