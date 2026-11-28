"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { nav, profile } from "@/lib/data";

export default function Navbar() {
  const [dark, setDark] = useState(true);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => { setDark(document.documentElement.classList.contains("dark")); }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    nav.forEach((n) => { const el = document.getElementById(n.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/80 backdrop-blur">
      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 top-0 h-0.5 origin-left bg-accent" />
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#home" className="font-display text-xl font-bold">Velmurugan<span className="text-accent">.</span></a>
        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} aria-current={active === n.id ? "page" : undefined}
                className={`relative rounded-full px-3 py-2 text-sm transition-colors hover:text-fg ${active === n.id ? "text-fg" : "text-muted"}`}>
                {n.label}
                {active === n.id && <motion.span layoutId="nav-dot" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded bg-accent" />}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button onClick={toggle} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            className="grid h-10 w-10 place-items-center rounded-full border border-line hover:border-accent">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a href={profile.resume} download className="hidden items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accentfg hover:brightness-110 sm:inline-flex">
            <Download size={16} /> Resume
          </a>
          <button className="grid h-10 w-10 place-items-center rounded-full border border-line lg:hidden" aria-expanded={open}
            aria-label="Toggle menu" onClick={() => setOpen(!open)}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-line bg-bg px-6 lg:hidden">
            {nav.map((n) => (
              <li key={n.id}><a href={`#${n.id}`} onClick={() => setOpen(false)}
                className={`block py-3 ${active === n.id ? "font-semibold text-accenttext" : "text-muted"}`}>{n.label}</a></li>
            ))}
            <li className="py-3"><a href={profile.resume} download className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accentfg"><Download size={16} /> Resume</a></li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
