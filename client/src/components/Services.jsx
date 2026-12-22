import { motion } from "framer-motion";
import { ArrowRight, Bot, BrainCircuit, Clock, FileText, Globe, Languages, LifeBuoy, MessageCircle, Rocket, ShieldCheck, Store, Workflow } from "lucide-react";
import { process, profile, services } from "../data/profile";
import { projects } from "../data/projects";
import { Reveal, SectionHeader, TelegramIcon, WhatsAppIcon } from "./ui";
import { spotlightMove } from "./fx";

const ICONS = { Bot, BrainCircuit, Store, Globe, ShieldCheck, Workflow, MessageCircle, FileText, Rocket, LifeBuoy };
const titleOf = Object.fromEntries(projects.map((p) => [p.id, p.title]));

export default function Services({ onOpen }) {
  return (
    <section id="services" className="relative">
      <div className="pointer-events-none absolute right-0 top-20 h-[28rem] w-[28rem] rounded-full bg-cyan-500/10 blur-[140px]" />
      <div className="section">
        <SectionHeader eyebrow="Freelance services" title={<>Hire me for your <span className="grad-text">next project</span></>}>
          I take freelance work from businesses, schools, clinics and start-ups in Cambodia and abroad. Every service below is backed by
          projects you can open and try right here.
        </SectionHeader>

        <Reveal>
          <div className="mb-10 flex flex-wrap gap-3 text-sm">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-emerald-300">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /></span>
              Available for freelance
            </span>
            <span className="chip inline-flex items-center gap-2"><Languages size={14} /> Khmer · English</span>
            <span className="chip inline-flex items-center gap-2"><Clock size={14} /> Phnom Penh, UTC+7 · remote worldwide</span>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <Reveal key={s.title} delay={(i % 3) * 0.06}>
                <motion.article onMouseMove={spotlightMove} whileHover={{ y: -4 }}
                  className="spotlight flex h-full flex-col rounded-3xl border border-white/10 bg-ink-900 p-6">
                  <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400/20 to-violet-500/20 text-cyan-300"><Icon size={22} /></span>
                  <h3 className="font-display text-xl font-bold text-white">{s.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-400">{s.text}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {s.tags.map((t) => <span key={t} className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-gray-400">{t}</span>)}
                  </div>
                  <div className="mt-5 border-t border-white/5 pt-4">
                    <p className="mb-2 text-[11px] uppercase tracking-wider text-gray-500">See it working</p>
                    <div className="flex flex-wrap gap-2">
                      {s.proof.filter((id) => titleOf[id]).map((id) => (
                        <button key={id} onClick={() => onOpen(id)}
                          className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-300 transition hover:border-cyan-300/50 hover:text-white">
                          {titleOf[id]}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <h3 className="mb-6 mt-20 font-display text-2xl font-bold text-white">How we work together</h3>
        </Reveal>
        <ol className="grid gap-4 md:grid-cols-4">
          {process.map((p, i) => {
            const Icon = ICONS[p.icon];
            return (
              <Reveal key={p.title} delay={i * 0.06}>
                <li className="relative h-full rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <span className="absolute right-4 top-4 font-mono text-xs text-gray-600">0{i + 1}</span>
                  <Icon size={20} className="text-violet-300" />
                  <p className="mt-3 font-semibold text-white">{p.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-gray-400">{p.text}</p>
                </li>
              </Reveal>
            );
          })}
        </ol>

        <Reveal>
          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl border border-white/10 bg-gradient-to-r from-cyan-500/10 via-violet-500/10 to-pink-500/10 p-6 md:flex-row md:items-center md:p-8">
            <div>
              <p className="font-display text-2xl font-bold text-white">Have a project in mind?</p>
              <p className="mt-1 text-gray-400">Send a short description and I'll reply with questions or a quote.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={profile.links.telegram} target="_blank" rel="noreferrer" className="btn-primary inline-flex items-center gap-2"><TelegramIcon size={16} /> Telegram</a>
              <a href={profile.links.whatsapp} target="_blank" rel="noreferrer" className="btn-ghost inline-flex items-center gap-2"><WhatsAppIcon size={16} /> WhatsApp</a>
              <a href="#contact" className="btn-ghost inline-flex items-center gap-2">Message form <ArrowRight size={16} /></a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
