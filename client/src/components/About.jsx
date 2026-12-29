import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { Brain, GraduationCap, Layers, Shield, Wrench } from "lucide-react";
import { journey, skills } from "../data/profile";
import { projects } from "../data/projects";
import { certificates } from "../data/certificates";
import { CountUp, Reveal, SectionHeader } from "./ui";
import { spotlightMove } from "./fx";

const ICONS = { brain: Brain, layers: Layers, shield: Shield, wrench: Wrench };
const TONES = ["text-cyan-300", "text-violet-300", "text-emerald-300", "text-amber-300"];

function Timeline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <div ref={ref} className="relative pl-8">
      <div className="absolute left-[7px] top-2 h-full w-px bg-white/10" />
      <motion.div style={{ scaleY }} className="absolute left-[7px] top-2 h-full w-px origin-top bg-gradient-to-b from-cyan-400 via-violet-400 to-pink-400" />
      <ol className="space-y-8">
        {journey.map((j, i) => (
          <Reveal as="li" key={j.title} delay={i * 0.03} className="relative">
            <span className="absolute -left-8 top-1.5 grid h-4 w-4 place-items-center rounded-full border border-cyan-300/60 bg-ink-950">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
            </span>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">{j.date}</p>
            <p className="mt-1 font-display text-lg font-bold text-white">{j.title}</p>
            <p className="text-sm leading-relaxed text-gray-400">{j.text}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="grid gap-16 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <SectionHeader eyebrow="About" title={<>Building for the people <span className="grad-text">around me</span></>} />
          <Reveal className="space-y-5 text-lg leading-relaxed text-gray-400">
            <p>
              I'm Khun, a developer from Phnom Penh with <strong className="text-white">3+ years</strong> of hands-on work in full-stack web development.
              I started with PHP and Laravel, moved into React and Node, and in 2026 I added <strong className="text-white">AI engineering</strong>. Today I work across AI,
              <strong className="text-white"> full-stack development</strong> and <strong className="text-white">cyber security</strong>.
            </p>
            <p>
              I like problems I can see from my own street: a shop owner counting two currencies, a farmer looking at a sick cassava leaf,
              a grandmother receiving a fake bank SMS. Each project here starts from one of those, and I write down honestly what works and what doesn't.
            </p>
            <p>
              Right now I am <strong className="text-white">AI Integration Developer at YAI TexLink</strong> and <strong className="text-white">Trainer at GK SMART Cambodia</strong>. At TexLink I work on three AI projects: CCTV AI Face Scan, CE AI Motion and AI Media Post.
            </p>
          </Reveal>

          <Reveal className="mt-8 flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cyan-400/10 text-cyan-300"><GraduationCap /></span>
            <div>
              <p className="font-semibold text-white">Bachelor's degree, Management Information Systems (MIS)</p>
              <p className="text-sm text-gray-400">SETEC Institute, Phnom Penh · in progress</p>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {[[projects.length, "", "projects"], [certificates.length, "", "certificates"], [3, "+", "years building"]].map(([n, s, l]) => (
              <Reveal key={l} className="rounded-2xl border border-white/10 p-4 text-center">
                <p className="font-display text-4xl font-bold text-white"><CountUp to={n} suffix={s} /></p>
                <p className="mt-1 text-xs uppercase tracking-wider text-gray-500">{l}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-8 font-mono text-xs uppercase tracking-[0.25em] text-gray-500">Journey</p>
          <Timeline />
        </div>
      </div>

      <div id="skills" className="mt-28">
        <SectionHeader eyebrow="Skills" title={<>The <span className="grad-text">toolbox</span></>} />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {skills.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <Reveal key={s.title} delay={i * 0.06}>
                <div onMouseMove={spotlightMove} className="spotlight h-full rounded-3xl border border-white/10 bg-ink-900 p-6">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-white/5 ${TONES[i]}`}><Icon /></span>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">{s.title}</h3>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {s.items.map((t) => <li key={t} className="chip">{t}</li>)}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
