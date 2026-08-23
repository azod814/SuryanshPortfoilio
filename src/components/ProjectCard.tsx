"use client";

import React from "react";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

import {
  Code2,
  ExternalLink,
} from "lucide-react";

export interface ProjectType {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  githubUrl: string;
  liveUrl?: string;
}

export default function ProjectCard({
  project,
}: {
  project: ProjectType;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, {
    stiffness: 200,
    damping: 20,
  });

  const mouseY = useSpring(y, {
    stiffness: 200,
    damping: 20,
  });

  const rotateX = useTransform(
    mouseY,
    [-0.5, 0.5],
    ["14deg", "-14deg"]
  );

  const rotateY = useTransform(
    mouseX,
    [-0.5, 0.5],
    ["-14deg", "14deg"]
  );

  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();

    x.set(
      (e.clientX - rect.left) / rect.width - 0.5
    );

    y.set(
      (e.clientY - rect.top) / rect.height - 0.5
    );
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group relative rounded-2xl border border-cyan-500/20 bg-zinc-950/80 p-6 shadow-[0_0_20px_rgba(6,182,212,0.1)] backdrop-blur-xl transition-all duration-300 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]"
    >
      {/* Project Image */}
      <div
        style={{
          transform: "translateZ(35px)",
        }}
        className="relative h-48 w-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900"
      >
        <img
          src={project.image}
          alt={project.title}
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/600x400/09090b/06b6d4?text=Project+Preview";
          }}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Project Content */}
      <div
        style={{
          transform: "translateZ(45px)",
        }}
        className="mt-5"
      >
        <h3 className="text-xl font-bold tracking-wide text-white transition-colors group-hover:text-cyan-400">
          {project.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          {project.description}
        </p>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-cyan-900/50 bg-cyan-950/40 px-2.5 py-1 text-xs font-medium text-cyan-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="mt-6 flex items-center gap-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:border-zinc-500 hover:bg-zinc-800"
          >
            <Code2 size={16} />
            Code
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-cyan-400"
            >
              <ExternalLink size={16} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}