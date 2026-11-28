"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUp,
  Brain,
  Briefcase,
  Code2,
  Cpu,
  Download,
  GraduationCap,
  Github,
  Globe,
  HeartPulse,
  Linkedin,
  Mail,
  MapPin,
  Monitor,
  PenTool,
  Phone,
  Send,
  Server,
  Smartphone,
  Stethoscope,
  Truck,
  Users,
} from "lucide-react";
import Reveal from "./Reveal";
import {
  about,
  education,
  experience,
  heroTech,
  highlights,
  nav,
  profile,
  projects,
  skills,
} from "@/lib/data";

const icons: Record<string, React.ElementType> = {
  briefcase: Briefcase,
  code: Code2,
  heart: HeartPulse,
  users: Users,
  pen: PenTool,
  stethoscope: Stethoscope,
  brain: Brain,
  monitor: Monitor,
  cpu: Cpu,
  grad: GraduationCap,
  truck: Truck,
  server: Server,
  phone: Smartphone,
};
const btn =
  "inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition hover:-translate-y-0.5";
const btnP = `${btn} bg-accent text-accentfg hover:brightness-110`;
const btnS = `${btn} border border-line hover:border-accent`;
const chip =
  "rounded-full border border-line bg-bg2 px-3 py-1 text-xs font-medium";

function Section({
  id,
  title,
  intro,
  alt,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  alt?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`py-24 ${alt ? "bg-bg2" : ""}`}>
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            {title}
          </h2>
          {intro && <p className="mt-3 max-w-xl text-muted">{intro}</p>}
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      <div className="bg-grid absolute inset-0" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="font-semibold tracking-widest text-accenttext">
            HELLO, I&apos;M
          </p>
          <h1 className="mt-3 font-display text-5xl font-bold tracking-tight sm:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-5 font-display text-2xl text-fg sm:text-3xl">
            Frontend Developer crafting modern digital experiences.
          </p>
          <p className="mt-5 max-w-xl text-muted">
            Software Developer with 4+ years of experience building web, mobile,
            desktop, and IoT applications. Currently focused on React.js and
            Next.js, developing scalable interfaces and healthcare technology
            solutions.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {heroTech.map((t) => (
              <li key={t} className={`${chip} border-accent/60`}>
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className={btnP}>
              View My Work
            </a>
            <a href={profile.resume} download className={btnS}>
              <Download size={18} /> Download Resume
            </a>
            <a href="#contact" className={btnS}>
              Contact Me
            </a>
          </div>
        </div>
        {/* Abstract geometric graphic: nested squares around a code glyph */}
        {/* Profile photo with an offset amber frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative order-first mx-auto w-full max-w-[15rem] sm:max-w-xs lg:order-last lg:max-w-sm"
        >
          <div
            aria-hidden
            className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl border-2 border-accent"
          />
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-line bg-accent">
            <Image
              src="/profile.jpg"
              alt="Portrait of Velmurugan R"
              width={400}
              height={400}
              priority
              sizes="(min-width: 1024px) 384px, 320px"
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="block"
        >
          <ArrowDown />
        </motion.span>
      </a>
    </section>
  );
}

export function About() {
  return (
    <Section id="about" title="About" alt>
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="max-w-prose space-y-4 text-muted">
          {about.map((p) => (
            <Reveal key={p}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {highlights.map((h, i) => {
            const I = icons[h.icon];
            return (
              <Reveal key={h.label} delay={i * 0.05}>
                <li className="flex h-full items-center gap-3 rounded-2xl border border-line bg-card p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent text-accentfg">
                    <I size={20} />
                  </span>
                  <span className="font-medium">{h.label}</span>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Professional Experience">
      <ol className="relative ml-3 border-l-2 border-line">
        {experience.map((e) => (
          <li
            key={e.company + e.period}
            className="relative pb-12 pl-8 last:pb-0"
          >
            <span
              className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-4 border-bg bg-accent"
              aria-hidden
            />
            <Reveal>
              <h3 className="font-display text-xl font-bold">
                {e.role} – {e.company}
              </h3>
              <p className="mt-1 text-sm text-accenttext">
                {e.period} | {e.location}
              </p>
              <div className="mt-4 space-y-5">
                {e.groups.map((g, gi) => (
                  <div
                    key={gi}
                    className="rounded-2xl border border-line bg-card p-5"
                  >
                    {"title" in g && g.title && (
                      <h4 className="mb-2 font-semibold">{g.title}</h4>
                    )}
                    <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted marker:text-accent">
                      {g.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      title="Featured Projects"
      alt
      {/* intro="Preview images are placeholders until project screenshots are available." */}
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => {
          const I = icons[p.icon];
          return (
            <Reveal key={p.name} delay={(i % 3) * 0.08} className="h-full">
              <motion.article
                whileHover={{ y: -6 }}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card hover:border-accent"
              >
                <div
                  className="bg-grid relative grid h-40 place-items-center border-b border-line bg-bg2"
                  role="img"
                  aria-label={`${p.name} preview placeholder`}
                >
                  <I size={44} className="text-accent" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold text-accenttext">
                    {p.category}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold">
                    {p.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-muted">
                    {p.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <li key={t} className={chip}>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="Technical Skills">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => {
          const I = icons[s.icon];
          return (
            <Reveal key={s.title} delay={i * 0.05}>
              <div className="h-full rounded-2xl border border-line bg-card p-6">
                <div className="flex items-center gap-3">
                  <I className="text-accenttext" size={22} />
                  <h3 className="font-display text-lg font-bold">{s.title}</h3>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.items.map((t) => (
                    <li
                      key={t}
                      className={`${chip} cursor-default hover:border-accent`}
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" title="Education" alt>
      <ol className="relative ml-3 border-l-2 border-line">
        {education.map((e) => (
          <li key={e.degree} className="relative pb-10 pl-8 last:pb-0">
            <span
              className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-4 border-bg bg-accent"
              aria-hidden
            />
            <Reveal>
              <h3 className="font-display text-xl font-bold">{e.degree}</h3>
              <p className="text-muted">{e.school}</p>
              <p className="mt-1 text-sm text-accenttext">{e.period}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Social({
  href,
  label,
  Icon,
}: {
  href: string;
  label: string;
  Icon: React.ElementType;
}) {
  const cls =
    "inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm";
  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${cls} hover:border-accent`}
    >
      <Icon size={16} /> {label}
    </a>
  ) : (
    <span className={`${cls} text-muted`} title="Add this URL in lib/data.ts">
      <Icon size={16} /> {label} (add link)
    </span>
  );
}

export function Contact() {
  const details = [
    { I: Mail, v: profile.email, h: `mailto:${profile.email}` },
    {
      I: Phone,
      v: profile.phone,
      h: `tel:${profile.phone.replace(/\s/g, "")}`,
    },
    { I: MapPin, v: profile.location },
    { I: Globe, v: profile.portfolio, h: `https://${profile.portfolio}` },
  ];
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(String(f.get("subject")))}&body=${encodeURIComponent(body)}`;
  };
  const field =
    "w-full rounded-xl border border-line bg-bg px-4 py-3 text-sm placeholder:text-muted focus:border-accent";
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Let&apos;s Build Something Meaningful Together.
          </h2>
          <p className="mt-4 max-w-md text-muted">
            I&apos;m always interested in connecting with developers, teams, and
            organizations working on innovative technology solutions.
          </p>
          <ul className="mt-8 space-y-3">
            {details.map(({ I, v, h }) => (
              <li key={v} className="flex items-center gap-3">
                <I size={18} className="text-accenttext" />
                {h ? (
                  <a href={h} className="hover:text-accenttext">
                    {v}
                  </a>
                ) : (
                  <span>{v}</span>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className={btnP}>
              <Mail size={18} /> Email Me
            </a>
            <Social href={profile.linkedin} label="LinkedIn" Icon={Linkedin} />
            <Social href={profile.github} label="GitHub" Icon={Github} />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <form
            onSubmit={onSubmit}
            className="space-y-4 rounded-2xl border border-line bg-card p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm">
                Name
                <input
                  name="name"
                  required
                  className={`${field} mt-1`}
                  placeholder="Your name"
                />
              </label>
              <label className="text-sm">
                Email
                <input
                  name="email"
                  type="email"
                  required
                  className={`${field} mt-1`}
                  placeholder="you@example.com"
                />
              </label>
            </div>
            <label className="block text-sm">
              Subject
              <input
                name="subject"
                required
                className={`${field} mt-1`}
                placeholder="What is this about?"
              />
            </label>
            <label className="block text-sm">
              Message
              <textarea
                name="message"
                required
                rows={5}
                className={`${field} mt-1`}
                placeholder="Tell me about your project"
              />
            </label>
            <button type="submit" className={btnP}>
              <Send size={18} /> Send Message
            </button>
            <p className="text-xs text-muted">
              Sending opens your email app with the message prefilled.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg2 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-bold">{profile.name}</p>
          <p className="text-sm text-muted">{profile.role}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-4 text-sm text-muted">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="hover:text-accenttext">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          {profile.linkedin && (
            <a href={profile.linkedin} aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
          )}
          {profile.github && (
            <a href={profile.github} aria-label="GitHub">
              <Github size={18} />
            </a>
          )}
          <a
            href="#home"
            aria-label="Back to top"
            className="grid h-10 w-10 place-items-center rounded-full bg-accent text-accentfg"
          >
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
      <p className="mt-8 text-center text-xs text-muted">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </footer>
  );
}
