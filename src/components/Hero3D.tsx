"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  ArrowDown,
  ShieldCheck,
} from "lucide-react";
import { personalInfo } from "@/data/portfolioData";

export default function Hero3D() {
  const scrollToProjects = () => {
    document
      .getElementById("projects")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#030712]"
    >
      {/* ================= BACKGROUND ================= */}

      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />

      <div className="absolute inset-0 opacity-[0.08] hero-grid" />

      {/* ================= MAIN LAYOUT ================= */}

      <div className="relative z-10 mx-auto grid min-h-screen w-full max-w-[1680px] items-center gap-14 px-6 pb-20 pt-28 sm:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-24 lg:px-12 xl:gap-32 xl:px-16">
        {/* ================= LEFT CONTENT ================= */}

        <motion.div
          initial={{
            opacity: 0,
            x: -45,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative z-20 lg:left-[-24px] lg:max-w-xl xl:left-[-48px]"
        >
          {/* Availability Badge */}

          <motion.div
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.15,
              duration: 0.45,
            }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-300 sm:text-xs"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />

            Available for opportunities
          </motion.div>

          {/* Intro */}

          <motion.p
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 0.25,
              duration: 0.4,
            }}
            className="mb-3 text-[10px] font-semibold uppercase tracking-[0.42em] text-zinc-500 sm:text-xs"
          >
            Hello, I&apos;m
          </motion.p>

          {/* Name */}

          <motion.h1
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.3,
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-5xl font-black leading-[0.92] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-8xl"
          >
            Suryansh
            <br />

            <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
              Sharma
            </span>
          </motion.h1>

          {/* Divider */}

          <motion.div
            initial={{
              scaleX: 0,
              opacity: 0,
            }}
            animate={{
              scaleX: 1,
              opacity: 1,
            }}
            transition={{
              delay: 0.45,
              duration: 0.65,
            }}
            className="my-7 h-px max-w-md origin-left bg-gradient-to-r from-cyan-400 via-cyan-400/30 to-transparent"
          />

          {/* Role */}

          <motion.h2
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.4,
              duration: 0.45,
            }}
            className="text-xl font-bold text-zinc-200 sm:text-2xl"
          >
            {personalInfo.role}
          </motion.h2>

          {/* Description */}

          <motion.p
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.48,
              duration: 0.45,
            }}
            className="mt-5 max-w-xl text-base leading-8 text-zinc-400 sm:text-lg"
          >
            I&apos;m a BCA student, cybersecurity enthusiast and creative
            developer focused on building practical security tools, modern web
            applications and unique digital experiences.
          </motion.p>

          {/* ================= SKILL TAGS ================= */}

          <div className="mt-7 flex flex-wrap gap-2">
            {[
              "Cybersecurity",
              "Web Development",
              "Python",
              "Graphic Design",
              "Video Editing",
              "Creative Design",
            ].map((item, index) => (
              <motion.span
                key={item}
                initial={{
                  opacity: 0,
                  y: 12,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.55 + index * 0.06,
                  duration: 0.3,
                  ease: "easeOut",
                }}
                whileHover={{
                  y: -3,
                  scale: 1.02,
                }}
                className="cursor-default rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-zinc-300 backdrop-blur-md transition-colors duration-150 hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300"
              >
                {item}
              </motion.span>
            ))}
          </div>

          {/* ================= BUTTONS ================= */}

          <motion.div
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.9,
              duration: 0.4,
            }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            {/* Explore Button */}

            <motion.button
              onClick={scrollToProjects}
              whileHover={{
                y: -3,
                scale: 1.02,
              }}
              whileTap={{
                scale: 0.98,
              }}
              transition={{
                duration: 0.15,
              }}
              className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3.5 font-bold text-[#020408] shadow-lg shadow-cyan-500/20"
            >
              Explore My Work

              <ArrowDown
                size={18}
                className="transition-transform duration-200 group-hover:translate-y-1"
              />
            </motion.button>

            {/* GitHub */}

            <motion.a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noreferrer"
              whileHover={{
                y: -3,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors duration-150 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-300"
              aria-label="GitHub"
            >
              <Github size={20} />
            </motion.a>

            {/* LinkedIn */}

            {personalInfo.socials.linkedin !== "YOUR_LINKEDIN_LINK" && (
              <motion.a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                whileHover={{
                  y: -3,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors duration-150 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </motion.a>
            )}
          </motion.div>
        </motion.div>

        {/* ================= RIGHT PHOTO ================= */}

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.94,
            x: 40,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            x: 0,
          }}
          transition={{
            duration: 0.75,
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mx-auto flex min-h-[500px] w-full items-center justify-center sm:min-h-[580px] lg:left-8 lg:ml-auto lg:min-h-[620px] lg:max-w-[720px] xl:left-14 xl:min-h-[680px]"
        >
          {/* Outer Rotating Ring */}

          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
            className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-dashed border-cyan-400/20 sm:h-[470px] sm:w-[470px] lg:h-[520px] lg:w-[520px]"
          />

          {/* Inner Rotating Ring */}

          <motion.div
            animate={{
              rotate: -360,
            }}
            transition={{
              duration: 28,
              repeat: Infinity,
              ease: "linear",
            }}
            className="pointer-events-none absolute h-[285px] w-[285px] rounded-full border border-blue-400/15 sm:h-[390px] sm:w-[390px] lg:h-[440px] lg:w-[440px]"
          />

          {/* Glow */}

          <div className="pointer-events-none absolute h-[280px] w-[280px] rounded-full bg-cyan-500/20 blur-[100px] sm:h-[420px] sm:w-[420px]" />

          {/* ================= PROFILE IMAGE ================= */}

          <motion.div
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative z-10 h-[390px] w-[285px] overflow-hidden rounded-[2rem] border border-cyan-400/25 bg-gradient-to-b from-cyan-400/10 to-transparent p-1 shadow-[0_0_70px_rgba(34,211,238,0.14)] sm:h-[510px] sm:w-[370px] lg:h-[550px] lg:w-[400px]"
          >
            <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] bg-[#07111d]">
              <Image
              src={personalInfo.profileImage}
               alt="Suryansh Sharma"
               fill
               priority
                sizes="(max-width: 640px) 285px, (max-width: 1024px) 370px, 400px"
                 className="object-cover object-[58%_35%] opacity-95 transition-transform duration-500 hover:scale-[1.025]"
               />

              {/* Image Overlay */}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020408] via-[#020408]/15 to-transparent" />

              {/* Name Information */}

              <div className="absolute bottom-0 left-0 w-full p-5 sm:p-6">
                <div className="flex items-center gap-2 text-cyan-300">
                  <ShieldCheck size={16} />

                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] sm:text-xs">
                    Digital Portfolio
                  </span>
                </div>

                <h3 className="mt-2 text-xl font-black text-white sm:text-2xl">
                  Suryansh Sharma
                </h3>

                <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
                  Cybersecurity • Development • Creative
                </p>
              </div>
            </div>
          </motion.div>

          {/* ================= FOCUS BADGE ================= */}

          <motion.div
            animate={{
              y: [0, -6, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-0 top-[18%] z-20 rounded-xl border border-cyan-400/20 bg-[#07111d]/90 px-3 py-2.5 backdrop-blur-xl sm:-left-1 sm:px-4 sm:py-3 lg:left-2"
          >
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-zinc-500 sm:text-[10px]">
              Focus
            </p>

            <p className="mt-1 text-xs font-bold text-cyan-300 sm:text-sm">
              Security & Tech
            </p>
          </motion.div>

          {/* ================= EXPERIENCE BADGE ================= */}

          <motion.div
            animate={{
              y: [0, 7, 0],
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-[16%] right-0 z-20 rounded-xl border border-blue-400/20 bg-[#07111d]/90 px-3 py-2.5 backdrop-blur-xl sm:-right-1 sm:px-4 sm:py-3 lg:right-2"
          >
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-zinc-500 sm:text-[10px]">
              Experience
            </p>

            <p className="mt-1 text-xs font-bold text-blue-300 sm:text-sm">
              Build • Learn • Create
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* ================= BOTTOM SCROLL ================= */}

      <motion.button
        type="button"
        onClick={scrollToProjects}
        animate={{
          y: [0, 7, 0],
        }}
        transition={{
          duration: 1.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 text-zinc-500 transition-colors hover:text-cyan-400"
        aria-label="Scroll to projects"
      >
        <ArrowDown size={20} />
      </motion.button>
    </section>
  );
}