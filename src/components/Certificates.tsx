"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { certificatesData } from "@/data/portfolioData";
import { Award, Expand, X } from "lucide-react";

export default function Certificates() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<(typeof certificatesData)[number] | null>(null);

  return (
    <section
      id="certificates"
      className="relative mx-auto max-w-6xl px-6 py-24"
    >
      {/* Header */}
      <div className="mb-14 text-center">
        <p className="mb-3 text-sm font-bold tracking-[0.3em] text-cyan-400">
          ACHIEVEMENTS & LEARNING
        </p>

        <h2 className="text-4xl font-black text-white sm:text-5xl">
          CERTIFICATIONS
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
          Training, certifications and practical learning experiences
          that helped shape my technical journey.
        </p>
      </div>

      {/* Certificate Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {certificatesData.map((certificate, index) => (
          <motion.div
            key={certificate.id}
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
              amount: 0.15,
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{
              y: -8,
            }}
            className="group relative overflow-hidden rounded-2xl border border-cyan-500/20 bg-zinc-950/80 backdrop-blur-xl transition-colors duration-300 hover:border-cyan-400/60 hover:shadow-[0_0_35px_rgba(6,182,212,0.15)]"
          >
            {/* Certificate Image */}
            <button
              onClick={() =>
                setSelectedCertificate(certificate)
              }
              className="relative block aspect-[1.42/1] w-full overflow-hidden bg-[#07111d] text-left"
              aria-label={`View ${certificate.title}`}
            >
              <Image
                src={certificate.image}
                alt={certificate.title}
                fill
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712]/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              {/* View Button */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-300 group-hover:opacity-100">
                <motion.div
                  initial={{ scale: 0.8 }}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-[#07111d]/90 px-4 py-2 text-sm font-bold text-cyan-300 backdrop-blur-xl"
                >
                  <Expand size={16} />
                  View Certificate
                </motion.div>
              </div>
            </button>

            {/* Content */}
            <div className="relative p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
                <Award size={20} />
              </div>

              <h3 className="text-xl font-bold text-white">
                {certificate.title}
              </h3>

              <p className="mt-2 text-xs font-semibold text-cyan-400">
                {certificate.issuer}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {certificate.description}
              </p>

              <div className="mt-5 flex items-center justify-between">
                <div className="inline-flex rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                  {certificate.year}
                </div>

                <button
                  onClick={() =>
                    setSelectedCertificate(certificate)
                  }
                  className="text-xs font-bold text-zinc-500 transition-colors hover:text-cyan-400"
                >
                  Click to view →
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Certificate Popup */}
      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: 0.2,
            }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-8"
            onClick={() =>
              setSelectedCertificate(null)
            }
          >
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.85,
                y: 30,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.9,
                y: 20,
              }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 24,
              }}
              onClick={(event) =>
                event.stopPropagation()
              }
              className="relative max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#07111d] shadow-[0_0_80px_rgba(6,182,212,0.15)]"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
                <div>
                  <h3 className="text-sm font-bold text-white sm:text-base">
                    {selectedCertificate.title}
                  </h3>

                  <p className="mt-1 text-xs text-cyan-400">
                    {selectedCertificate.issuer} •{" "}
                    {selectedCertificate.year}
                  </p>
                </div>

                <button
                  onClick={() =>
                    setSelectedCertificate(null)
                  }
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-zinc-400 transition-all duration-200 hover:rotate-90 hover:border-cyan-400 hover:text-cyan-300"
                  aria-label="Close certificate"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Full Certificate */}
              <div className="relative flex max-h-[78vh] min-h-[300px] items-center justify-center overflow-auto bg-[#020408] p-3 sm:p-6">
                <Image
                  src={selectedCertificate.image}
                  alt={selectedCertificate.title}
                  width={1600}
                  height={1100}
                  className="h-auto max-h-[70vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}