"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

import {
  Github,
  ExternalLink,
  ArrowUpRight,
  ArrowDown,
  Sparkles,
  Code2,
} from "lucide-react";

import { projectsData } from "@/data/portfolioData";

type Project = (typeof projectsData)[number];

const GITHUB_PROFILE = "https://github.com/azod814";

function ProjectSlide({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 0.25, 0.75, 1],
    [80, 0, 0, -80]
  );

  const imageRotate = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [6, 0, 0, -6]
  );

  const contentY = useTransform(
    scrollYProgress,
    [0, 0.25, 0.75, 1],
    [55, 0, 0, -55]
  );

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.1, 0.88, 1],
    [0, 1, 1, 0]
  );

  const scale = useTransform(
    scrollYProgress,
    [0, 0.18, 0.85, 1],
    [0.94, 1, 1, 0.94]
  );

  const isReverse = index % 2 !== 0;

  const hasValidGithub =
    project.githubUrl &&
    project.githubUrl.trim() !== "" &&
    !project.githubUrl.startsWith("YOUR_");

  const githubLink = hasValidGithub
    ? project.githubUrl
    : GITHUB_PROFILE;

  const hasLiveProject =
    project.liveUrl &&
    project.liveUrl.trim() !== "" &&
    !project.liveUrl.startsWith("YOUR_");

  return (
    <article
      ref={ref}
      className="relative h-[115vh] border-t border-cyan-500/10"
    >
      <div className="sticky top-0 flex min-h-screen items-center overflow-hidden">
        {/* BIG BACKGROUND NUMBER */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
          <motion.span
            style={{
              y: imageY,
            }}
            className="select-none text-[15rem] font-black leading-none text-white/[0.015] sm:text-[24rem] lg:text-[32rem]"
          >
            {String(index + 1).padStart(2, "0")}
          </motion.span>
        </div>

        {/* BACKGROUND GLOW */}
        <div
          className={`pointer-events-none absolute top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-cyan-500/[0.09] blur-[150px] ${
            isReverse ? "left-[0%]" : "right-[0%]"
          }`}
        />

        {/* EXTRA BLUE GLOW */}
        <div
          className={`pointer-events-none absolute bottom-[-20%] h-[350px] w-[350px] rounded-full bg-blue-500/[0.06] blur-[130px] ${
            isReverse ? "right-[10%]" : "left-[10%]"
          }`}
        />

        <motion.div
          style={{
            opacity,
            scale,
          }}
          className="relative mx-auto w-full max-w-7xl px-6 py-20"
        >
          {/* PROJECT COUNTER */}
          <div className="mb-8 flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />

              <span className="text-xs font-bold tracking-[0.4em] text-cyan-400">
                SELECTED PROJECT
              </span>
            </div>

            <div className="h-px w-12 bg-cyan-500/40 sm:w-20" />

            <span className="font-mono text-sm text-zinc-500">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(projectsData.length).padStart(2, "0")}
            </span>
          </div>

          <div
            className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${
              isReverse ? "lg:[direction:rtl]" : ""
            }`}
          >
            {/* ================= IMAGE SIDE ================= */}
            <motion.div
              style={{
                y: imageY,
                rotateY: imageRotate,
                transformPerspective: 1400,
              }}
              whileHover={{
                rotateY: isReverse ? -3 : 3,
                rotateX: -1,
                scale: 1.015,
              }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 24,
                mass: 0.6,
              }}
              className={`relative ${
                isReverse ? "lg:[direction:ltr]" : ""
              }`}
            >
              {/* OUTER GLOW */}
              <motion.div
                animate={{
                  opacity: [0.35, 0.8, 0.35],
                  scale: [0.96, 1.04, 0.96],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute -inset-10 rounded-[3rem] bg-cyan-500/[0.07] blur-3xl"
              />

              {/* CYBER CORNER */}
              <div className="pointer-events-none absolute -left-3 -top-3 z-20 h-20 w-20 border-l border-t border-cyan-400/60" />

              <div className="pointer-events-none absolute -bottom-3 -right-3 z-20 h-20 w-20 border-b border-r border-cyan-400/60" />

              {/* FLOATING SMALL LINE */}
              <motion.div
                animate={{
                  opacity: [0.35, 1, 0.35],
                  scaleX: [0.8, 1, 0.8],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -right-8 top-1/4 hidden h-px w-20 origin-left bg-gradient-to-r from-cyan-400 to-transparent lg:block"
              />

              {/* ================= CONTINUOUS FLOATING IMAGE ================= */}
              <motion.div
                animate={{
                  y: [0, -8, -3, 7, 0],
                  x: [0, 3, 6, -3, 0],
                  rotate: [0, 0.35, 0, -0.25, 0],
                }}
                transition={{
                  duration: 7.5 + index * 0.5,
                  repeat: Infinity,
                  repeatType: "mirror",
                  ease: "easeInOut",
                }}
                className="relative"
              >
                {/* MAIN IMAGE FRAME */}
                <div className="group relative overflow-hidden rounded-[2rem] border border-cyan-400/25 bg-[#06101a]/90 p-3 shadow-[0_35px_100px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-all duration-500 hover:border-cyan-400/60 hover:shadow-[0_35px_120px_rgba(6,182,212,0.12)]">
                  {/* TOP TECH BAR */}
                  <div className="absolute left-0 top-0 z-30 flex w-full items-center justify-between px-7 py-6">
                    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/60 px-4 py-2 backdrop-blur-xl">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />

                      <span className="text-[10px] font-bold tracking-[0.25em] text-cyan-300">
                        PROJECT_
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-black/50 px-3 py-2 text-zinc-500 backdrop-blur-xl sm:flex">
                      <Code2 size={13} />

                      <span className="text-[9px] font-bold tracking-[0.2em]">
                        BUILD
                      </span>
                    </div>
                  </div>

                  {/* IMAGE */}
                  <div className="relative flex w-full items-center justify-center overflow-hidden rounded-[1.45rem] bg-[#030810]">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      animate={{
                        scale: [1, 1.018, 1.032, 1.018, 1],
                        x: [0, -3, 3, 2, 0],
                        y: [0, 2, -2, 1, 0],
                      }}
                      transition={{
                        duration: 10 + index,
                        repeat: Infinity,
                        repeatType: "mirror",
                        ease: "easeInOut",
                      }}
                      className="relative z-10 block h-auto w-full max-h-[70vh] object-contain transition-all duration-700 ease-out group-hover:scale-[1.055]"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />

                    {/* FALLBACK */}
                    <div className="absolute inset-0 flex min-h-[320px] items-center justify-center bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.12),transparent_60%)]">
                      <div className="text-center">
                        <p className="text-6xl font-black text-cyan-400/20">
                          {String(index + 1).padStart(2, "0")}
                        </p>

                        <p className="mt-3 text-xs font-bold uppercase tracking-[0.3em] text-zinc-600">
                          Project Preview
                        </p>
                      </div>
                    </div>

                    {/* IMAGE OVERLAY */}
                    <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#020408]/75 via-transparent to-[#020408]/20" />

                    {/* ANIMATED LIGHT SWEEP */}
                    <motion.div
                      animate={{
                        x: ["-120%", "220%"],
                        opacity: [0, 0.25, 0.15, 0],
                      }}
                      transition={{
                        duration: 5.5 + index * 0.3,
                        repeat: Infinity,
                        repeatDelay: 2,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute inset-y-0 z-20 w-[35%] -skew-x-12 bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent blur-xl"
                    />

                    {/* SIDE LIGHT */}
                    <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-px bg-gradient-to-b from-transparent via-cyan-400/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </div>

                  {/* BOTTOM INFO BAR */}
                  <div className="relative z-30 flex items-center justify-between px-4 pb-2 pt-5">
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-500">
                        SECURITY / DEVELOPMENT
                      </p>

                      <p className="mt-1 text-xs font-semibold text-cyan-300">
                        Interactive Project Preview
                      </p>
                    </div>

                    <motion.div
                      animate={{
                        rotate: [0, 90, 180, 270, 360],
                      }}
                      transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/20 text-cyan-400"
                    >
                      <Sparkles size={14} />
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              {/* FLOATING PROJECT NUMBER */}
              <motion.div
                animate={{
                  y: [0, -6, 0],
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-7 -right-3 z-40 hidden h-24 w-24 items-center justify-center rounded-2xl border border-cyan-400/30 bg-[#07101a]/95 text-3xl font-black text-cyan-400 shadow-[0_0_45px_rgba(34,211,238,0.15)] backdrop-blur-xl sm:flex"
              >
                {String(index + 1).padStart(2, "0")}
              </motion.div>
            </motion.div>

            {/* ================= CONTENT SIDE ================= */}
            <motion.div
              style={{
                y: contentY,
              }}
              className={`relative ${
                isReverse ? "lg:[direction:ltr]" : ""
              }`}
            >
              {/* CATEGORY */}
              <div className="flex items-center gap-3">
                <div className="h-px w-10 bg-cyan-400" />

                <p className="text-xs font-bold uppercase tracking-[0.4em] text-cyan-400">
                  {project.tags[0]}
                </p>
              </div>

              {/* TITLE */}
              <h3 className="mt-6 text-4xl font-black leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
                {project.title}
              </h3>

              {/* DIVIDER */}
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "6rem" }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: 0.15,
                }}
                className="mt-8 h-px bg-gradient-to-r from-cyan-400 to-transparent"
              />

              {/* DESCRIPTION */}
              <p className="mt-8 max-w-xl text-base leading-8 text-zinc-400 sm:text-lg">
                {project.description}
              </p>

              {/* TAGS */}
              <div className="mt-8 flex flex-wrap gap-2.5">
                {project.tags.map((tag) => (
                  <motion.span
                    key={tag}
                    whileHover={{
                      y: -3,
                      scale: 1.03,
                    }}
                    transition={{
                      duration: 0.15,
                    }}
                    className="rounded-full border border-cyan-500/20 bg-cyan-500/[0.04] px-4 py-2 text-xs font-medium text-cyan-200 transition-all duration-200 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-100"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>

              {/* BUTTONS */}
              <div className="mt-10 flex flex-wrap gap-4">
                <motion.a
                  whileHover={{
                    y: -3,
                    scale: 1.02,
                  }}
                  whileTap={{
                    scale: 0.97,
                  }}
                  transition={{
                    duration: 0.15,
                  }}
                  href={githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3.5 font-semibold text-white transition-all duration-200 hover:border-cyan-400/50 hover:bg-cyan-400/10"
                >
                  <Github
                    size={18}
                    className="transition-transform duration-200 group-hover:-rotate-12"
                  />

                  View Code
                </motion.a>

                {hasLiveProject && (
                  <motion.a
                    whileHover={{
                      y: -3,
                      scale: 1.02,
                    }}
                    whileTap={{
                      scale: 0.97,
                    }}
                    transition={{
                      duration: 0.15,
                    }}
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3.5 font-bold text-black shadow-[0_0_30px_rgba(34,211,238,0.2)] transition-all duration-200 hover:shadow-[0_0_45px_rgba(34,211,238,0.35)]"
                  >
                    <ExternalLink size={18} />

                    Live Project

                    <ArrowUpRight
                      size={17}
                      className="transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </motion.a>
                )}
              </div>

              {/* NEXT PROJECT */}
              {index < projectsData.length - 1 && (
                <div className="mt-12 flex items-center gap-3 text-xs text-zinc-500">
                  <ArrowDown
                    size={16}
                    className="animate-bounce text-cyan-400"
                  />

                  <span className="uppercase tracking-[0.25em]">
                    Scroll for next project
                  </span>
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </article>
  );
}

export default function Projects3D() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#02050a]"
    >
      {/* SECTION HEADER */}
      <div className="relative border-y border-cyan-500/10 bg-[#030810]">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 rounded-full bg-cyan-500/[0.06] blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32">
          <motion.div
            initial={{
              opacity: 0,
              y: 35,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />

              <p className="text-xs font-bold uppercase tracking-[0.5em] text-cyan-400">
                My Work / Experiments
              </p>
            </div>

            <h2 className="mt-6 text-5xl font-black leading-none text-white sm:text-7xl lg:text-8xl">
              SELECTED
              <br />

              <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                PROJECTS
              </span>
            </h2>

            <p className="mt-8 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
              A collection of security tools, web applications,
              experiments and creative projects. Each project has its
              own story, purpose and technical approach.
            </p>

            <div className="mt-10 flex items-center gap-5">
              <div className="h-px w-20 bg-gradient-to-r from-cyan-400 to-transparent" />

              <span className="font-mono text-xs tracking-[0.3em] text-zinc-500">
                {String(projectsData.length).padStart(2, "0")} PROJECTS
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* PROJECT SLIDES */}
      <div>
        {projectsData.map((project, index) => (
          <ProjectSlide
            key={project.id}
            project={project}
            index={index}
          />
        ))}
      </div>

      {/* END */}
      <div className="relative border-t border-cyan-500/10 px-6 py-20 text-center">
        <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-80 -translate-x-1/2 rounded-full bg-cyan-500/[0.04] blur-[100px]" />

        <p className="relative text-xs font-bold uppercase tracking-[0.45em] text-zinc-500">
          More projects coming soon
        </p>
      </div>
    </section>
  );
}