"use client";

import { useEffect, useRef, useState, useCallback } from "react";

/* ---------------- data ---------------- */
const skills: [string, string, string][] = [
  ["HTML", "Web Development", "Intermediate"], ["CSS", "Web Development", "Intermediate"],
  ["JavaScript", "Programming", "Basic"], ["Python", "Programming", "Intermediate"],
  ["C", "Programming", "Basic"], ["C++", "Programming", "Basic"],
  ["SQL", "Database", "Intermediate"], ["Kali Linux", "Cybersecurity", "Intermediate"],
  ["Nmap", "Security Tool", "Intermediate"], ["Wireshark", "Security Tool", "Basic"],
  ["Burp Suite", "Web Security", "Basic"], ["Network Security", "Cybersecurity", "Intermediate"],
  ["OSINT", "Cybersecurity", "Intermediate"], ["Git & GitHub", "Dev Tool", "Intermediate"],
  ["Figma", "UI/UX Design", "Intermediate"], ["Graphic Design", "Creative", "Intermediate"],
  ["Video Editing", "Creative", "Intermediate"], ["Thumbnail Making", "Content", "Intermediate"],
];

type Project = { n: string; cat: string; t: string; img: string; d: string; tags: string[]; code: string; live?: string };
const projects: Project[] = [
  { n: "01", cat: "Real-time web app", t: "HACKRONIX Chat", img: "/projects/hackronix-chat.jpg",
    d: "A real-time chat platform where people connect with just a username — no sign-up friction. Clean interface, fast messaging, smooth UX.",
    tags: ["Real-Time", "Web App", "UI/UX"], code: "https://github.com/azod814", live: "https://hackronixchat.wuaze.com/" },
  { n: "02", cat: "Python · OSINT", t: "Vehicle Information Tool", img: "/projects/vehicle-info.jpg",
    d: "A CLI OSINT tool that fetches Indian vehicle registration details from a public API — clean rich-text terminal output, caching and JSON export. Built for ethical research.",
    tags: ["Python", "OSINT", "CLI"], code: "https://github.com/azod814/VEHICLE_INFORMATION" },
  { n: "03", cat: "Resource hub", t: "DesignSphere Hub", img: "/projects/designsphere.jpg",
    d: "A one-stop resource hub for UI/UX beginners — icons, PNGs, fonts, tutorials and learning material organised in one clean place.",
    tags: ["HTML", "CSS", "JavaScript"], code: "https://suryansh814.github.io/Design-Sphere-Hub/" },
  { n: "04", cat: "Utility", t: "Mic Config", img: "/projects/mic-config.jpg",
    d: "A practical microphone configuration and management utility with a simple, no-nonsense interface.",
    tags: ["Utility", "Tool", "Config"], code: "https://github.com/azod814/MicConfig" },
  { n: "05", cat: "Cybersecurity", t: "ShadowNet", img: "/projects/shadownet.jpg",
    d: "A security-awareness framework for understanding social-engineering techniques and real-time campaign monitoring — strictly for education and authorised testing.",
    tags: ["Python", "Flask", "Security"], code: "https://github.com/azod814/ShadowNet" },
  { n: "06", cat: "Cybersecurity", t: "Cam-Access", img: "/projects/cam-access.jpg",
    d: "A camera-access awareness lab built with Flask & WebSockets to demonstrate how permission-based social engineering works — for ethical testing only.",
    tags: ["Python", "Flask", "WebSockets"], code: "https://github.com/azod814/CAM-ACCE" },
  { n: "07", cat: "Creative web app", t: "EmojiSphere Pro", img: "/projects/emojisphere-pro.jpg",
    d: "A playful encryption tool that turns text into password-locked emoji sequences — unique pattern per message, modern dark UI.",
    tags: ["Python", "Crypto", "GUI"], code: "https://github.com/azod814/EmojiCipher-Pro" },
];

const designs = [
  { img: "/designs/design-1.jpg", cap: "Gaming Thumbnail", cls: "wide" },
  { img: "/designs/design-2.jpg", cap: "Event Poster", cls: "tall" },
  { img: "/designs/design-3.jpg", cap: "Cinematic Poster", cls: "" },
  { img: "/designs/design-4.jpg", cap: "Game Artwork", cls: "" },
  { img: "/designs/design-5.jpg", cap: "Movie Poster", cls: "tall" },
  { img: "/designs/design-6.jpg", cap: "Concept Art", cls: "wide" },
];

const certs = [
  { yr: "2025", t: "Cyber Security Training", iss: "Sunder Deep Engineering College", img: "/projects/certificate-1.jpg",
    d: "90-hour hands-on training covering ethical hacking, network security, vulnerability assessment, Kali Linux and Burp Suite." },
  { yr: "2026", t: "Cyber Security Internship", iss: "CCIT Technologies Pvt. Ltd.", img: "/projects/certificate-2.jpg",
    d: "Six-month internship in the Cyber Security department — vulnerability assessment, security testing and controlled lab environments." },
  { yr: "2024", t: "Basic Computer", iss: "SPT Computer Education", img: "/projects/certificate-3.jpg",
    d: "Computer fundamentals and practical technical skills — graded A." },
  { yr: "2024", t: "Adobe Photoshop", iss: "SPT Computer Education", img: "/projects/certificate-4.jpg",
    d: "Hands-on Photoshop and creative-design training — graded A." },
];

const roles = ["Cybersecurity Enthusiast", "Security Tool Developer", "Creative Web Developer", "OSINT & Python"];
const secCats = new Set(["Cybersecurity", "Security Tool", "Web Security"]);
const creCats = new Set(["Creative", "Content", "UI/UX Design"]);
const lvw: Record<string, string> = { Basic: "40%", Intermediate: "72%", Advanced: "92%" };
const marqueeWords = ["Cybersecurity", "Ethical Hacking", "Python", "Web Development", "OSINT", "Network Security", "Graphic Design", "Video Editing", "Kali Linux", "UI / UX"];

/* ---------------- icons ---------------- */
const GitHub = () => (<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 2 6.6 2 12.3c0 4.5 2.9 8.3 6.8 9.7.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.4-3.4-1.4-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5 4-1.3 6.8-5.1 6.8-9.7C22 6.6 17.5 2 12 2Z" /></svg>);
const LinkedIn = () => (<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0ZM.3 8.4h4.4V24H.3V8.4Zm7.3 0h4.2v2.1h.1c.6-1.1 2-2.3 4.2-2.3 4.5 0 5.3 2.9 5.3 6.8V24h-4.4v-6.9c0-1.6 0-3.8-2.3-3.8s-2.6 1.8-2.6 3.6V24H7.6V8.4Z" /></svg>);

export default function Home() {
  const [role, setRole] = useState("");
  const [lb, setLb] = useState<string | null>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  /* typed role */
  useEffect(() => {
    let ri = 0, ci = 0, del = false, timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const w = roles[ri];
      setRole(w.slice(0, ci));
      if (!del && ci < w.length) { ci++; timer = setTimeout(tick, 65); }
      else if (!del && ci === w.length) { del = true; timer = setTimeout(tick, 1600); }
      else if (del && ci > 0) { ci--; timer = setTimeout(tick, 32); }
      else { del = false; ri = (ri + 1) % roles.length; timer = setTimeout(tick, 260); }
    };
    tick();
    return () => clearTimeout(timer);
  }, []);

  /* 3D parallax */
  useEffect(() => {
    const deck = deckRef.current, stage = stageRef.current;
    if (!deck || !stage) return;
    if (matchMedia("(prefers-reduced-motion:reduce)").matches || !matchMedia("(pointer:fine)").matches) return;
    let rx = 0, ry = 0, tx = 0, ty = 0, raf = 0;
    const loop = () => {
      rx += (tx - rx) * 0.08; ry += (ty - ry) * 0.08;
      deck.style.transform = `rotateY(${rx * 12}deg) rotateX(${-ry * 12}deg)`;
      if (Math.abs(tx - rx) > 0.001 || Math.abs(ty - ry) > 0.001) raf = requestAnimationFrame(loop); else raf = 0;
    };
    const move = (e: MouseEvent) => {
      const r = stage.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const leave = () => { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(loop); };
    stage.addEventListener("mousemove", move);
    stage.addEventListener("mouseleave", leave);
    return () => { stage.removeEventListener("mousemove", move); stage.removeEventListener("mouseleave", leave); cancelAnimationFrame(raf); };
  }, []);

  /* reveal on scroll */
  useEffect(() => {
    const io = new IntersectionObserver((es) => {
      es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* lightbox escape */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setLb(null); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const [menu, setMenu] = useState(false);
  const closeMenu = useCallback(() => setMenu(false), []);

  return (
    <>
      <div className="bgfx"><div className="orb o1" /><div className="orb o2" /><div className="grid" /></div>

      <header>
        <nav className="wrap">
          <a href="#top" className="brand"><span className="dot" /> Suryansh<span style={{ color: "var(--mut)", fontWeight: 400 }}>.dev</span></a>
          <div className="navlinks">
            <a href="#about">About</a><a href="#skills">Skills</a><a href="#work">Work</a>
            <a href="#designs">Designs</a><a href="#certs">Certificates</a>
          </div>
          <a href="#contact" className="nav-cta">Let&apos;s connect →</a>
          <button className="burger" aria-label="Menu" onClick={() => setMenu(true)}>☰</button>
        </nav>
      </header>

      <div className={"msheet" + (menu ? " on" : "")}>
        <button className="mx" aria-label="Close" onClick={closeMenu}>✕</button>
        {["about", "skills", "work", "designs", "certs", "contact"].map((h) => (
          <a key={h} href={"#" + h} onClick={closeMenu}>{h[0].toUpperCase() + h.slice(1)}</a>
        ))}
      </div>

      <div className="container" id="top">
        {/* HERO */}
        <section className="hero wrap">
          <div className="hero-grid">
            <div>
              <div className="status"><span className="pulse" /> Available for internships &amp; freelance work</div>
              <h1>Suryansh<br /><span className="l2">Sharma</span></h1>
              <p className="role mono">{role}<span className="caret" /></p>
              <p className="lead">BCA student and cybersecurity enthusiast who builds practical security tools, clean web apps and bold creative work — where logic meets design.</p>
              <div className="chips">
                <span className="chip c">Cybersecurity</span><span className="chip c">OSINT</span>
                <span className="chip">Web Development</span><span className="chip">Python</span>
                <span className="chip v">Graphic Design</span><span className="chip v">Video Editing</span>
              </div>
              <div className="hero-cta">
                <a href="#work" className="btn btn-p">Explore my work
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
                <a href="#contact" className="btn btn-g">Get in touch</a>
                <a href="https://github.com/azod814" target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub"><GitHub /></a>
                <a href="https://www.linkedin.com/in/suryansh-sharma-b5550a395" target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn"><LinkedIn /></a>
              </div>
            </div>

            <div className="stage" ref={stageRef}>
              <div className="deck" ref={deckRef}>
                <div className="layer l-glow" />
                <div className="layer l-grid" />
                <div className="layer l-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <div className="photo-frame"><img src="/projects/profile.jpg" alt="Suryansh Sharma" /><div className="scanline" /></div>
                </div>
                <div className="badge-float bf-1"><span className="bi" style={{ background: "rgba(255,138,61,.15)", color: "var(--copper)" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2 4 6v6c0 5 3.4 8.5 8 10 4.6-1.5 8-5 8-10V6l-8-4Z" /></svg></span>
                  <div><b>Security</b><span>Kali · Nmap · Burp</span></div></div>
                <div className="badge-float bf-2"><span className="bi" style={{ background: "rgba(139,123,255,.15)", color: "var(--violet)" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h10" /></svg></span>
                  <div><b>Developer</b><span>Python · Web</span></div></div>
                <div className="badge-float bf-3"><span className="bi" style={{ background: "rgba(255,138,61,.15)", color: "var(--copper)" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m12 2 2.6 6.6L21 9l-5 4.3L17.5 20 12 16.5 6.5 20 8 13.3 3 9l6.4-.4L12 2Z" /></svg></span>
                  <div><b>Creative</b><span>Design · Video</span></div></div>
              </div>
            </div>
          </div>
        </section>

        {/* marquee */}
        <div className="marquee">
          <div className="mtrack">
            {[0, 1].map((k) => (
              <span key={k}>{marqueeWords.map((w, i) => (<span key={i}>{w}<b> ✦ </b></span>))}</span>
            ))}
          </div>
        </div>

        {/* ABOUT */}
        <section className="sec wrap" id="about">
          <div className="shead rv">
            <span className="eyebrow">01 — About me</span>
            <h2>More than just writing code.</h2>
            <p>Technology, curiosity and creativity run through everything I build.</p>
          </div>
          <div className="about-grid">
            <div className="about-body rv">
              <p>I&apos;m passionate about <strong>cybersecurity, ethical hacking and problem-solving</strong>. I like understanding how systems work, where they break, and turning that into practical tools people can actually use.</p>
              <p>Alongside the technical side, I work in <strong>graphic design, thumbnail making and cinematic video editing</strong>. That mix lets me approach every project with both logic and a strong visual sense — a rare combination in security work.</p>
              <p>Right now I&apos;m an <strong>MCA student</strong>, sharpening both tracks: deeper security fundamentals and more ambitious builds.</p>
            </div>
            <div className="stats rv">
              <div className="stat"><span className="n">3+</span><span className="lbl"><b>Years</b><span>Creative &amp; technical experience</span></span></div>
              <div className="stat"><span className="n">8+</span><span className="lbl"><b>Projects</b><span>Security tools &amp; web apps shipped</span></span></div>
              <div className="stat"><span className="n">4</span><span className="lbl"><b>Certificates</b><span>Security &amp; technical training</span></span></div>
            </div>
          </div>
        </section>
        <div className="wrap"><div className="sec-line" /></div>

        {/* SKILLS */}
        <section className="sec wrap" id="skills">
          <div className="shead rv">
            <span className="eyebrow">02 — Tech arsenal</span>
            <h2>Tools I build &amp; break with.</h2>
            <p>A working set of security tools, languages and creative software I use to ship real projects.</p>
          </div>
          <div className="sk-wrap">
            {skills.map(([n, c, l]) => {
              const sec = secCats.has(c), cre = creCats.has(c);
              const bc = sec ? "var(--copper)" : cre ? "var(--violet)" : "#6f7891";
              const gc = sec ? "rgba(255,138,61,.14)" : cre ? "rgba(139,123,255,.14)" : "rgba(120,130,150,.1)";
              return (
                <div className="sk" key={n} style={{ ["--bc" as string]: bc, ["--gc" as string]: gc }}>
                  <div className="nm">{n}</div><div className="cat">{c}</div>
                  <div className="lv"><i style={{ ["--w" as string]: lvw[l] }} /></div>
                </div>
              );
            })}
          </div>
        </section>
        <div className="wrap"><div className="sec-line" /></div>

        {/* WORK */}
        <section className="sec wrap" id="work">
          <div className="shead rv">
            <span className="eyebrow">03 — Selected work</span>
            <h2>Projects &amp; experiments.</h2>
            <p>Security tools, web apps and creative builds — each with its own purpose and story.</p>
          </div>
          <div className="proj-grid">
            {projects.map((p) => (
              <div className="pcard" key={p.n}><div className="pinner">
                <div className="pshot">
                  <span className="pnum">{p.n}</span>
                  {p.live && <span className="plive">● Live</span>}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.img} alt={p.t} loading="lazy" />
                </div>
                <div className="pbody">
                  <div className="pcat">{p.cat}</div>
                  <h3>{p.t}</h3>
                  <p className="pdesc">{p.d}</p>
                  <div className="ptags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                  <div className="plinks">
                    <a className="plink code" href={p.code} target="_blank" rel="noopener noreferrer">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m8 6-6 6 6 6M16 6l6 6-6 6" /></svg> View code</a>
                    {p.live && (
                      <a className="plink demo" href={p.live} target="_blank" rel="noopener noreferrer">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17 17 7M8 7h9v9" /></svg> Live</a>
                    )}
                  </div>
                </div>
              </div></div>
            ))}
          </div>
        </section>
        <div className="wrap"><div className="sec-line" /></div>

        {/* DESIGNS */}
        <section className="sec wrap" id="designs">
          <div className="shead rv">
            <span className="eyebrow">04 — Creative work</span>
            <h2>Selected designs.</h2>
            <p>Thumbnails, posters and cinematic artwork — the visual side of what I do.</p>
          </div>
          <div className="dgal rv">
            {designs.map((d) => (
              <div className={"dcell " + d.cls} key={d.img} onClick={() => setLb(d.img)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={d.img} alt={d.cap} loading="lazy" /><span className="cap">{d.cap}</span>
              </div>
            ))}
          </div>
        </section>
        <div className="wrap"><div className="sec-line" /></div>

        {/* CERTS */}
        <section className="sec wrap" id="certs">
          <div className="shead rv">
            <span className="eyebrow">05 — Credentials</span>
            <h2>Certifications.</h2>
            <p>Training and hands-on programmes that shaped my technical path. Click any card to view the certificate.</p>
          </div>
          <div className="cgrid">
            {certs.map((c) => (
              <div className="ccard" key={c.t} onClick={() => setLb(c.img)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <div className="cthumb"><img src={c.img} alt={c.t} /><span className="mag">🔍 View</span></div>
                <div className="cmeta"><span className="yr">{c.yr}</span><h3>{c.t}</h3><span className="iss">{c.iss}</span><p>{c.d}</p></div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact wrap" id="contact">
          <span className="eyebrow rv">06 — Contact</span>
          <h2 className="rv" style={{ marginTop: 16 }}>Let&apos;s build something <span className="g">interesting.</span></h2>
          <p className="rv">Have a project, an idea or an opportunity? Whether it&apos;s cybersecurity, development or creative work — I&apos;d love to hear about it.</p>
          <a href="mailto:xazod444@gmail.com" className="cmail rv">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 5h18v14H3z" /><path d="m3 6 9 7 9-7" /></svg>
            xazod444@gmail.com</a>
          <div className="csoc rv">
            <a href="https://github.com/azod814" target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub"><GitHub /></a>
            <a href="https://www.linkedin.com/in/suryansh-sharma-b5550a395" target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn"><LinkedIn /></a>
          </div>
          <p className="cfaint">New Delhi, India · open to remote</p>
        </section>

        <footer><span className="mono">©</span> 2026 Suryansh Sharma — built with curiosity, code &amp; creativity.</footer>
      </div>

      {lb && (
        <div className="lb on" onClick={(e) => { if (e.target === e.currentTarget) setLb(null); }}>
          <button className="x" aria-label="Close" onClick={() => setLb(null)}>✕</button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={lb} alt="" />
        </div>
      )}
    </>
  );
}
