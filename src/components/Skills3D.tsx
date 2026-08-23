"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { skillsData } from "@/data/portfolioData";

export default function Skills3D() {
  const totalSkills = skillsData.length;

  // Hovered skill temporarily comes to the front
  const [activeSkill, setActiveSkill] = useState<number | null>(null);

  return (
    <section
      id="skills"
      className="relative min-h-screen overflow-hidden border-y border-cyan-500/10 bg-[#030712] py-28"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.12),transparent_45%)]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* ================= HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.45em] text-cyan-400">
            My Technical Universe
          </p>

          <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-6xl">
            TECH{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              ARSENAL
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
            A collection of technologies, cybersecurity tools, development
            skills and creative abilities that I use to build projects,
            explore security and turn ideas into practical digital
            experiences.
          </p>

          {/* STATS */}
          <div className="mt-8 flex justify-center gap-8 sm:gap-14">
            <div>
              <div className="text-3xl font-black text-white">
                {totalSkills}+
              </div>

              <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                Skills
              </div>
            </div>

            <div>
              <div className="text-3xl font-black text-cyan-400">
                08+
              </div>

              <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                Projects
              </div>
            </div>

            <div>
              <div className="text-3xl font-black text-white">
                04
              </div>

              <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                Certificates
              </div>
            </div>
          </div>
        </motion.div>

        {/* ================= DESKTOP 3D ORBIT ================= */}
        <div
          className="relative mx-auto mt-16 hidden h-[850px] max-w-6xl lg:block"
          style={{ perspective: "1600px" }}
        >
          {/* Outer Glow */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/[0.03] blur-3xl" />

          {/* ORBIT RINGS */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 80,
              repeat: Infinity,
              ease: "linear",
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-cyan-500/10"
          />

          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 60,
              repeat: Infinity,
              ease: "linear",
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/20"
          />

          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 45,
              repeat: Infinity,
              ease: "linear",
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/30"
          />

          {/* ================= CENTER CORE ================= */}
          <motion.div
            animate={{
              scale: [1, 1.045, 1],
              boxShadow: [
                "0 0 25px rgba(6,182,212,0.15)",
                "0 0 70px rgba(6,182,212,0.32)",
                "0 0 25px rgba(6,182,212,0.15)",
              ],
            }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 z-20 flex h-44 w-44 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-cyan-400/40 bg-[#07111d]/95 backdrop-blur-xl"
          >
            <span className="text-2xl font-black tracking-[0.12em] text-white">
              TECH
            </span>

            <span className="mt-1 text-[10px] font-bold tracking-[0.45em] text-cyan-400">
              ARSENAL
            </span>

            <div className="mt-4 h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.9)]" />
          </motion.div>

          {/* ================= SKILLS ================= */}
          {skillsData.map((skill, index) => {
            const ringIndex = index % 3;

            const ring =
              ringIndex === 0
                ? 145
                : ringIndex === 1
                ? 255
                : 350;

            const sameRingSkills = skillsData.filter(
              (_, i) => i % 3 === ringIndex
            );

            const positionInRing = Math.floor(index / 3);

            const angleOffset =
              ringIndex === 0
                ? -90
                : ringIndex === 1
                ? -30
                : 25;

            const angle =
              (positionInRing * 360) / sameRingSkills.length +
              angleOffset;

            const x =
              Math.cos((angle * Math.PI) / 180) * ring;

            const y =
              Math.sin((angle * Math.PI) / 180) * ring;

            const isActive = activeSkill === index;

            const depth =
              (Math.sin((angle * Math.PI) / 180) + 1) / 2;

            const idleScale = 0.9 + depth * 0.1;

            const baseZIndex =
              30 + Math.round(depth * 100);

            // Har skill ka movement thoda different
            const moveX =
              index % 4 === 0
                ? 12
                : index % 4 === 1
                ? -10
                : index % 4 === 2
                ? 8
                : -7;

            const moveY =
              index % 3 === 0
                ? -10
                : index % 3 === 1
                ? 8
                : -7;

            return (
              /*
                OUTER LAYER
                Ye sirf skill ki ORIGINAL POSITION hai.
                Isme animation nahi hai.
                Isliye skill kabhi jump nahi karegi.
              */
              <div
                key={`${skill.name}-${index}`}
                className="absolute"
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                  transform: "translate(-50%, -50%)",
                  zIndex: isActive ? 300 : baseZIndex,
                  willChange: "transform",
                }}
              >
                {/*
                  MIDDLE LAYER
                  Bas smooth floating movement.
                  Hover ke time movement pause ho jayega.
                */}
                <motion.div
                  initial={{
                    opacity: 0,
                    scale: 0.55,
                  }}
                  whileInView={{
                    opacity: 1,
                    scale: idleScale,
                  }}
                  viewport={{ once: true }}
                  animate={{
                    x: isActive
                      ? 0
                      : [0, moveX, moveX * 0.45, -moveX, 0],

                    y: isActive
                      ? 0
                      : [0, moveY, -moveY * 0.4, -moveY, 0],
                  }}
                  transition={{
                    opacity: {
                      duration: 0.35,
                      delay: index * 0.035,
                    },

                    scale: {
                      type: "spring",
                      stiffness: 420,
                      damping: 30,
                      mass: 0.4,
                    },

                    x: isActive
                      ? {
                          duration: 0.18,
                          ease: "easeOut",
                        }
                      : {
                          duration:
                            7.2 + (index % 4) * 0.6,
                          repeat: Infinity,
                          ease: "easeInOut",
                        },

                    y: isActive
                      ? {
                          duration: 0.18,
                          ease: "easeOut",
                        }
                      : {
                          duration:
                            8 + (index % 5) * 0.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        },
                  }}
                  className="relative"
                >
                  {/*
                    INNER LAYER
                    Hover sirf yahan popup karega.
                    Position ko touch nahi karega.
                  */}
                  <motion.div
                    onMouseEnter={() =>
                      setActiveSkill(index)
                    }
                    onMouseLeave={() =>
                      setActiveSkill(null)
                    }
                    animate={{
                      scale: isActive ? 1.16 : 1,
                      y: isActive ? -18 : 0,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 28,
                      mass: 0.35,
                    }}
                    className="cursor-pointer"
                    style={{
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {/* SKILL CARD */}
                    <motion.div
                      animate={{
                        borderColor: isActive
                          ? "rgba(34,211,238,0.95)"
                          : `rgba(6,182,212,${
                              0.12 + depth * 0.18
                            })`,

                        boxShadow: isActive
                          ? "0 0 50px rgba(6,182,212,0.32), 0 18px 50px rgba(0,0,0,0.5)"
                          : `0 ${
                              10 + depth * 8
                            }px ${
                              35 + depth * 12
                            }px rgba(0,0,0,0.35)`,

                        rotateX: isActive
                          ? -2
                          : (0.5 - depth) * 4,

                        rotateY: isActive
                          ? 0
                          : (index % 2 === 0 ? 1 : -1) *
                            (2 + depth * 2),
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 450,
                        damping: 30,
                        mass: 0.4,
                      }}
                      className="group relative min-w-[145px] rounded-2xl border bg-[#070b12]/95 px-5 py-4 backdrop-blur-xl"
                      style={{
                        transformStyle: "preserve-3d",
                      }}
                    >
                      {/* Small active dot */}
                      <div
                        className={`absolute right-4 top-4 h-1.5 w-1.5 rounded-full transition-all duration-100 ${
                          isActive
                            ? "animate-pulse bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,1)]"
                            : "bg-cyan-400/70"
                        }`}
                      />

                      <div className="pr-4 text-sm font-bold text-white">
                        {skill.name}
                      </div>

                      <div className="mt-2 text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-400">
                        {skill.category}
                      </div>

                      <div className="mt-1 text-[10px] text-zinc-500">
                        {skill.level}
                      </div>

                      {/* HOVER GLOW */}
                      <motion.div
                        animate={{
                          opacity: isActive ? 1 : 0,
                        }}
                        transition={{
                          duration: 0.1,
                          ease: "easeOut",
                        }}
                        className="pointer-events-none absolute inset-0 rounded-2xl bg-cyan-400/[0.06]"
                      />

                      {/* Bottom scan line */}
                      <motion.div
                        animate={{
                          scaleX: isActive ? 1 : 0,
                          opacity: isActive ? 1 : 0,
                        }}
                        transition={{
                          duration: 0.16,
                          ease: "easeOut",
                        }}
                        className="pointer-events-none absolute bottom-0 left-[12%] h-px w-[76%] origin-center bg-gradient-to-r from-transparent via-cyan-300 to-transparent"
                      />
                    </motion.div>
                  </motion.div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* ================= MOBILE / TABLET ================= */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
          {skillsData.map((skill, index) => (
            <motion.div
              key={`${skill.name}-${index}`}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              whileHover={{
                y: -6,
                scale: 1.02,
              }}
              whileTap={{
                scale: 0.99,
              }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.05,
                duration: 0.25,
                ease: "easeOut",
              }}
              className="relative overflow-hidden rounded-2xl border border-cyan-500/15 bg-[#070b12] p-5 transition-colors duration-150 hover:border-cyan-400/50 hover:bg-[#09131d]"
            >
              <div className="absolute right-4 top-4 h-1.5 w-1.5 rounded-full bg-cyan-400" />

              <h3 className="font-bold text-white">
                {skill.name}
              </h3>

              <p className="mt-2 text-xs uppercase tracking-wider text-cyan-400">
                {skill.category}
              </p>

              <p className="mt-2 text-xs text-zinc-500">
                {skill.level}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ================= BOTTOM STRIP ================= */}
      <div className="absolute bottom-0 left-0 w-full border-t border-cyan-400/20 bg-cyan-400 py-3 text-center text-[10px] font-black uppercase tracking-[0.45em] text-black">
        Cybersecurity ✦ Development ✦ Security Tools ✦ Creative
      </div>
    </section>
  );
}