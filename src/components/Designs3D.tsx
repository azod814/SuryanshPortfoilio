"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useAnimationFrame,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { Palette, Sparkles, X } from "lucide-react";

const designsData = [
  {
    id: 1,
    title: "Gaming Thumbnail",
    category: "Thumbnail Design",
    description:
      "A vibrant and engaging Minecraft gaming thumbnail designed with custom character integration, bold visuals, and a strong sense of adventure.",
    image: "/designs/design-1.jpg",
    phase: 0,
    width: 270,
  },
  {
    id: 2,
    title: "Creative Poster",
    category: "Poster Design",
    description:
      "A clean and modern hackathon poster designed to represent innovation, collaboration, creativity, and impactful ideas.",
    image: "/designs/design-2.jpg",
    phase: 60,
    width: 290,
  },
  {
    id: 3,
    title: "Book Cover Artwork",
    category: "Book Cover",
    description:
      "A dark and cinematic book cover design that visually captures the feeling of solitude, isolation, and a journey through loneliness.",
    image: "/designs/design-3.jpg",
    phase: 120,
    width: 260,
  },
  {
    id: 4,
    title: "Thumbnail Artwork",
    category: "Thumbnail Design",
    description:
      "A dramatic gaming thumbnail created with cinematic visuals, intense action, and expressive character design to capture the game's chaotic atmosphere.",
    image: "/designs/design-4.jpg",
    phase: 180,
    width: 300,
  },
  {
    id: 5,
    title: "Creative Visual",
    category: "Creative Design",
    description:
      "A conceptual novel cover exploring duality and inner conflict through contrasting characters, expressive composition, and bold typography.",
    image: "/designs/design-5.jpg",
    phase: 240,
    width: 280,
  },
  {
    id: 6,
    title: "Graphic Artwork",
    category: "Graphic Design",
    description:
      "A cinematic and conceptual poster design created to tell a mysterious story through powerful visuals and typography.",
    image: "/designs/design-6.jpg",
    phase: 300,
    width: 260,
  },
];

type Design = (typeof designsData)[number];

export default function Designs3D() {
  const [activeDesign, setActiveDesign] = useState<Design | null>(null);
  const [expandedDesign, setExpandedDesign] = useState<Design | null>(null);

  const [isMounted, setIsMounted] = useState(false);

  const orbitAngle = useMotionValue(0);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setExpandedDesign(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useAnimationFrame((_, delta) => {
    if (isMounted && !activeDesign && !expandedDesign) {
      const speed = 0.015;

      orbitAngle.set(orbitAngle.get() + delta * speed);
    }
  });

  const closeExpandedDesign = () => {
    setExpandedDesign(null);
  };

  return (
    <section
      id="designs"
      className="relative z-10 overflow-hidden px-5 py-28 sm:px-6 lg:px-8"
    >
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[8%] top-[25%] h-[420px] w-[420px] rounded-full bg-cyan-500/[0.035] blur-[160px]" />

        <div className="absolute bottom-[5%] right-[8%] h-[500px] w-[500px] rounded-full bg-blue-500/[0.025] blur-[180px]" />
      </div>

      <div className="relative mx-auto max-w-[1450px]">
        {/* ================= HEADER ================= */}

        <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.06]">
                <Palette size={21} className="text-cyan-400" />
              </div>

              <p className="text-xs font-bold tracking-[0.35em] text-cyan-400">
                04 / CREATIVE WORK
              </p>
            </div>

            <h2 className="text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
              SELECTED{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                DESIGNS
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-sm"
          >
            <p className="leading-7 text-zinc-500">
              Explore the collection and hover over any creative project to
              bring it into focus and discover the story behind it.
            </p>

            <p className="mt-4 text-xs font-bold tracking-[0.25em] text-cyan-400/70">
              HOVER TO EXPLORE
            </p>
          </motion.div>
        </div>

        {/* ================= ORBIT AREA ================= */}

        <div className="relative h-[850px] w-full overflow-visible sm:h-[900px] lg:h-[1000px]">
          {/* CENTER VISUAL */}

          {!activeDesign && !expandedDesign && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="pointer-events-none absolute left-1/2 top-1/2 z-[5] w-full max-w-md -translate-x-1/2 -translate-y-1/2 text-center"
            >
              <p className="text-xs font-bold tracking-[0.45em] text-cyan-400/70">
                CREATIVE ARCHIVE
              </p>

              <h3 className="mt-5 text-3xl font-bold text-white/90 sm:text-4xl">
                Explore My
                <span className="block text-zinc-500">Visual Work.</span>
              </h3>

              <div className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />

              <p className="mt-5 leading-7 text-zinc-600">
                Designs continuously move around the archive.
                <br />
                Hover over one to bring it into focus.
              </p>
            </motion.div>
          )}

          {/* ORBIT RINGS */}

          {!activeDesign && !expandedDesign && (
            <>
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[58vw] max-h-[760px] w-[92%] max-w-[1200px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-cyan-400/[0.035]" />

              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[38vw] max-h-[520px] w-[62%] max-w-[850px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-white/[0.025]" />
            </>
          )}

          {/* DARK + BLUR BACKGROUND */}

          {(activeDesign || expandedDesign) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none absolute inset-0 z-[20] bg-[#020408]/85 backdrop-blur-md"
            />
          )}

          {/* ================= ORBITING DESIGNS ================= */}

          {designsData.map((design, index) => (
            <OrbitingDesign
              key={design.id}
              design={design}
              index={index}
              orbitAngle={orbitAngle}
              activeDesign={activeDesign}
              setActiveDesign={setActiveDesign}
              expandedDesign={expandedDesign}
              setExpandedDesign={setExpandedDesign}
              isMounted={isMounted}
            />
          ))}

          {/* ================= ACTIVE TEXT ================= */}

          {activeDesign && !expandedDesign && (
            <DesignInformation
              design={activeDesign}
              orbitAngle={orbitAngle}
            />
          )}
        </div>

        {/* BOTTOM */}

        <div className="mt-4 flex items-center justify-center gap-2 text-sm text-zinc-600">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
          Hover over a design to focus and explore
        </div>
      </div>

      {/* ================= FULL SCREEN IMAGE PREVIEW ================= */}

      <AnimatePresence>
        {expandedDesign && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[999] flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl sm:p-8"
            onClick={closeExpandedDesign}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.82, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex max-h-[92vh] w-auto max-w-[95vw] items-center justify-center"
              onClick={(event) => event.stopPropagation()}
            >
              {/* CLOSE BUTTON */}

              <button
                type="button"
                onClick={closeExpandedDesign}
                className="absolute -right-1 -top-12 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#071018]/90 text-white transition hover:scale-110 hover:border-cyan-400/60 hover:text-cyan-300 sm:right-0 sm:top-0"
                aria-label="Close image preview"
              >
                <X size={20} />
              </button>

              {/* LARGE IMAGE */}

              <div className="relative max-h-[88vh] overflow-hidden rounded-2xl border border-cyan-400/25 bg-[#05080d] shadow-[0_0_100px_rgba(6,182,212,0.18)]">
                <Image
                  src={expandedDesign.image}
                  alt={expandedDesign.title}
                  width={1800}
                  height={2200}
                  priority
                  draggable={false}
                  className="block max-h-[88vh] w-auto max-w-[90vw] object-contain"
                />

                {/* BOTTOM TITLE */}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent px-5 pb-5 pt-16">
                  <p className="text-[10px] font-bold tracking-[0.3em] text-cyan-300">
                    {expandedDesign.category.toUpperCase()}
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                    {expandedDesign.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* =========================================================
   ORBITING DESIGN COMPONENT
========================================================= */

function OrbitingDesign({
  design,
  index,
  orbitAngle,
  activeDesign,
  setActiveDesign,
  expandedDesign,
  setExpandedDesign,
  isMounted,
}: {
  design: Design;
  index: number;
  orbitAngle: ReturnType<typeof useMotionValue<number>>;
  activeDesign: Design | null;
  setActiveDesign: (design: Design | null) => void;
  expandedDesign: Design | null;
  setExpandedDesign: (design: Design | null) => void;
  isMounted: boolean;
}) {
  const angle = useTransform(
    orbitAngle,
    (value) => value + design.phase
  );

  const x = useTransform(angle, (value) => {
    const radiusX = 430;
    const radians = (value * Math.PI) / 180;

    return Math.round(Math.cos(radians) * radiusX * 1000) / 1000;
  });

  const y = useTransform(angle, (value) => {
    const radiusY = 300;
    const radians = (value * Math.PI) / 180;

    return Math.round(Math.sin(radians) * radiusY * 1000) / 1000;
  });

  const depthScale = useTransform(angle, (value) => {
    const radians = (value * Math.PI) / 180;

    const scale =
      0.78 + ((Math.sin(radians) + 1) / 2) * 0.22;

    return Math.round(scale * 100000) / 100000;
  });

  const isActive = activeDesign?.id === design.id;

  const isOtherActive =
    activeDesign !== null &&
    activeDesign.id !== design.id;

  const isExpanded = expandedDesign?.id === design.id;

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
      style={{
        x: isMounted ? x : 0,
        y: isMounted ? y : 0,
        zIndex: isExpanded ? 150 : isActive ? 100 : 10 + index,
      }}
      onMouseEnter={() => {
        if (!expandedDesign) {
          setActiveDesign(design);
        }
      }}
      onMouseLeave={() => {
        if (!expandedDesign) {
          setActiveDesign(null);
        }
      }}
      onClick={() => {
        setActiveDesign(design);
        setExpandedDesign(design);
      }}
    >
      {/* Card scale + opacity */}

      <motion.div
        animate={{
          opacity: isOtherActive && !expandedDesign ? 0.08 : 1,
          filter:
            isOtherActive && !expandedDesign
              ? "blur(8px) brightness(0.18)"
              : "blur(0px) brightness(1)",
        }}
        transition={{
          duration: 0.35,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          scale: isActive
            ? 1.18
            : isMounted
              ? depthScale
              : 1,
        }}
      >
        {/* Floating animation */}

        <motion.div
          animate={
            isMounted
              ? {
                  rotate: isActive
                    ? 0
                    : [-1.5, 1.5, -1.5],

                  y: isActive
                    ? -10
                    : [0, -5, 0],
                }
              : {
                  rotate: 0,
                  y: 0,
                }
          }
          transition={{
            rotate: {
              duration: 4 + index * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            },
            y: {
              duration: 2.8 + index * 0.2,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ${
            isActive
              ? "border-cyan-400/80 shadow-[0_0_90px_rgba(6,182,212,0.35)]"
              : "border-white/10 shadow-2xl"
          }`}
          style={{
            width: `min(${design.width}px, 32vw)`,
          }}
        >
          <Image
            src={design.image}
            alt={design.title}
            width={900}
            height={1200}
            draggable={false}
            className="block h-auto w-full select-none object-contain"
            priority={index < 2}
          />

          {/* IMAGE OVERLAY */}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

          {/* CATEGORY */}

          <div className="pointer-events-none absolute bottom-3 left-3">
            <span className="rounded-full border border-cyan-400/30 bg-[#020408]/90 px-3 py-1.5 text-[10px] font-bold tracking-[0.12em] text-cyan-300 backdrop-blur-xl sm:text-xs">
              {design.category}
            </span>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/* =========================================================
   ACTIVE DESIGN INFORMATION
========================================================= */

function DesignInformation({
  design,
  orbitAngle,
}: {
  design: Design;
  orbitAngle: ReturnType<typeof useMotionValue<number>>;
}) {
  const currentAngle =
    (orbitAngle.get() + design.phase) % 360;

  const radians =
    (currentAngle * Math.PI) / 180;

  const currentX = Math.cos(radians);

  const side =
    currentX > 0 ? "left" : "right";

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: side === "left" ? -40 : 40,
        y: 15,
      }}
      animate={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      transition={{
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`pointer-events-none absolute top-1/2 z-[110] hidden w-[340px] -translate-y-1/2 lg:block ${
        side === "left"
          ? "left-[4%] text-left"
          : "right-[4%] text-left"
      }`}
    >
      <div className="flex items-center gap-3">
        <Sparkles size={15} className="text-cyan-400" />

        <p className="text-xs font-bold tracking-[0.35em] text-cyan-400">
          {design.category.toUpperCase()}
        </p>
      </div>

      <h3 className="mt-5 text-4xl font-black leading-tight text-white">
        {design.title}
      </h3>

      <div className="mt-5 h-px w-24 bg-gradient-to-r from-cyan-400 to-transparent" />

      <p className="mt-5 text-base leading-8 text-zinc-400">
        {design.description}
      </p>
    </motion.div>
  );
}