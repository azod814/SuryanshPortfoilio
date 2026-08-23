"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Designs", href: "#designs" },
    { name: "Certificates", href: "#certificates" },
    { name: "Contact", href: "#contact" },
  ];

  const handleLinkClick = () => {
    setOpen(false);
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-cyan-500/10 bg-[#020408]/75 backdrop-blur-xl">
      {/* Subtle top glow */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6">
        {/* Logo */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="group relative text-xl font-black tracking-wider text-white sm:text-2xl"
        >
          SUR
          <span className="text-cyan-400 transition-colors duration-300 group-hover:text-cyan-300">
            YANSH
          </span>

          <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-cyan-400 transition-all duration-300 group-hover:w-full" />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-1.5 lg:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="group relative rounded-xl px-3 py-2 text-sm font-medium text-zinc-400 transition-colors duration-200 hover:bg-cyan-400/[0.07] hover:text-cyan-300"
            >
              {link.name}

              <span className="absolute bottom-1 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-cyan-400 transition-all duration-300 group-hover:w-5" />
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white transition-all duration-200 hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <motion.div
            animate={{ rotate: open ? 90 : 0 }}
            transition={{ duration: 0.2 }}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </motion.div>
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
              y: -10,
            }}
            animate={{
              opacity: 1,
              height: "auto",
              y: 0,
            }}
            exit={{
              opacity: 0,
              height: 0,
              y: -10,
            }}
            transition={{
              duration: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="overflow-hidden border-t border-white/[0.06] bg-[#020408]/95 px-5 backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 py-5">
              {links.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={handleLinkClick}
                  initial={{
                    opacity: 0,
                    y: 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    y: 5,
                  }}
                  transition={{
                    delay: index * 0.03,
                    duration: 0.2,
                  }}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.025] px-4 py-3 text-sm font-medium text-zinc-300 transition-all duration-200 hover:border-cyan-400/30 hover:bg-cyan-400/[0.08] hover:text-cyan-300"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}