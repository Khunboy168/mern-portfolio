import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight, AudioLines, Bot, Camera, Clapperboard, Code, Factory, FlaskConical, Gamepad2, Globe, Lock,
  PlayCircle, School, ScanEye, Search, Share2, Smartphone, SquareTerminal, Store, FileText, X, Sparkles,
} from "lucide-react";
import { categories, projects } from "../data/projects";
import { GithubIcon, SectionHeader } from "./ui";
import { ease, spotlightMove } from "./fx";

const CAT = {
  ai: { label: "AI & ML", ring: "text-cyan-300", grad: "from-cyan-500/30 via-sky-600/20 to-transparent" },
  fullstack: { label: "Full-Stack", ring: "text-violet-300", grad: "from-violet-500/30 via-fuchsia-600/20 to-transparent" },
  cyber: { label: "Cyber Security", ring: "text-emerald-300", grad: "from-emerald-500/30 via-teal-600/20 to-transparent" },
  work: { label: "Industry work", ring: "text-amber-300", grad: "from-amber-500/30 via-orange-600/20 to-transparent" },
  labs: { label: "R&D & games", ring: "text-pink-300", grad: "from-pink-500/30 via-rose-600/20 to-transparent" },
  early: { label: "Coursework", ring: "text-sky-300", grad: "from-sky-500/25 via-indigo-600/20 to-transparent" },
};
const ART = {
  factory: Factory, agent: Bot, camera: Camera, mobile: Smartphone, game: Gamepad2, terminal: SquareTerminal,
  media: Clapperboard, voice: AudioLines, vision: ScanEye, social: Share2, lab: FlaskConical, pos: Store,
  school: School, react: Code, form: FileText, web: Globe,
};
const STATUS = {
  live: { text: "Live demo", cls: "bg-emerald-400/15 text-emerald-300 border-emerald-400/30" },
  recorded: { text: "Recorded demo", cls: "bg-sky-400/15 text-sky-300 border-sky-400/30" },
  code: { text: "Source code", cls: "bg-white/10 text-gray-200 border-white/20" },
  private: { text: "Private code", cls: "bg-amber-400/10 text-amber-200 border-amber-400/25" },
};

function Cover({ p, big = false }) {
  if (p.img) {
    return (
      <img src={p.img} alt={`${p.title} screenshot`} loading="lazy"
        className={`w-full object-cover object-top transition duration-700 group-hover:scale-[1.05] ${big ? "aspect-[16/9]" : "aspect-[16/10]"}`} />
    );
  }
  const Icon = ART[p.art] || Sparkles;
  const c = CAT[p.cat];
  return (
    <div className={`relative grid w-full place-items-center overflow-hidden bg-ink-800 ${big ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
      <div className={`absolute inset-0 bg-gradient-to-br ${c.grad}`} />
      <div className="grid-bg absolute inset-0 opacity-70" />
      <div className="absolute h-40 w-40 animate-spin-slow rounded-full border border-dashed border-white/15" />
      <div className="absolute h-24 w-24 rounded-full border border-white/10" />
      <Icon size={big ? 64 : 44} strokeWidth={1.4} className={`relative ${c.ring} drop-shadow-[0_0_18px_currentColor] transition duration-500 group-hover:scale-110`} />
      <span className="absolute bottom-3 right-4 font-display text-sm font-semibold text-white/30">{p.title}</span>
    </div>
  );
}

function Card({ p, onOpen }) {
  const st = STATUS[p.status];
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.94, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.45, ease }}
      onMouseMove={spotlightMove}
      className="spotlight group flex flex-col rounded-3xl border border-white/10 bg-ink-900 p-2.5"
    >
      <button onClick={() => onOpen(p)} className="relative block overflow-hidden rounded-2xl text-left" aria-label={`Details: ${p.title}`}>
        <Cover p={p} />
        <span className={`absolute left-3 top-3 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur ${st.cls}`}>{st.text}</span>
        {p.featured && <span className="absolute right-3 top-3 rounded-full bg-black/50 px-2 py-1 text-[11px] font-semibold text-amber-200 backdrop-blur">★ Featured</span>}
      </button>
      <div className="flex flex-1 flex-col p-3.5 pt-4">
        <p className={`text-[11px] font-semibold uppercase tracking-widest ${CAT[p.cat].ring}`}>{CAT[p.cat].label}</p>
        <h3 className="mt-1 font-display text-xl font-bold text-white">
          {p.title} {p.kh && <span className="font-khmer text-base font-normal text-gray-400">· {p.kh}</span>}
        </h3>
        <p className="mt-1 text-sm text-gray-400">{p.tagline}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {p.stack.slice(0, 4).map((s) => <span key={s} className="chip">{s}</span>)}
        </div>
        <div className="mt-auto flex items-center gap-4 pt-4 text-sm font-semibold">
          {p.live && (
            <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-cyan-300 hover:text-white">
              {p.status === "private" ? "Website" : "Open demo"} <ArrowUpRight size={15} />
            </a>
          )}
          {p.code && (
            <a href={p.code} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-gray-300 hover:text-white">
              <GithubIcon size={15} /> Code
            </a>
          )}
          <button onClick={() => onOpen(p)} className="ml-auto text-gray-500 hover:text-white">Details</button>
        </div>
      </div>
    </motion.article>
  );
}

function Modal({ p, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = prev; };
  }, [onClose]);
  const st = STATUS[p.status];
  return (
    <motion.div
      className="fixed inset-0 z-[90] grid place-items-center bg-black/75 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose} role="dialog" aria-modal="true" aria-label={p.title}
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ duration: 0.4, ease }}
        onClick={(e) => e.stopPropagation()}
        className="group relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/10 bg-ink-900 shadow-2xl"
      >
        <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-black/60 text-white hover:bg-white hover:text-black">
          <X size={18} />
        </button>
        <Cover p={p} big />
        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${st.cls}`}>{st.text}</span>
            <span className={`text-xs font-semibold uppercase tracking-widest ${CAT[p.cat].ring}`}>{CAT[p.cat].label}</span>
          </div>
          <h3 className="mt-3 font-display text-3xl font-bold text-white md:text-4xl">
            {p.title} {p.kh && <span className="font-khmer text-2xl font-normal text-gray-400">· {p.kh}</span>}
          </h3>
          <p className="mt-1 text-lg text-gray-300">{p.tagline}</p>
          <p className="mt-5 leading-relaxed text-gray-400">{p.desc}</p>
          {p.course && <p className="mt-4 text-sm text-gray-500">Course skill: <span className="text-gray-300">{p.course}</span> (IBM AI Engineering)</p>}
          {p.status === "private" && (
            <p className="mt-4 flex items-start gap-2 text-sm text-amber-200/80">
              <Lock size={15} className="mt-0.5 shrink-0" />
              {p.cat === "work" ? "Built for an employer or team, so the code is not public. Happy to walk through it in an interview." : "The code is private for now. Happy to demo it on request."}
            </p>
          )}
          <div className="mt-6 flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
          <div className="mt-8 flex flex-wrap gap-3">
            {p.live && (
              <a href={p.live} target="_blank" rel="noreferrer" className="btn-primary">
                <PlayCircle size={18} /> {p.status === "private" ? "Visit website" : "Open the live demo"}
              </a>
            )}
            {p.code && <a href={p.code} target="_blank" rel="noreferrer" className="btn-ghost"><GithubIcon size={18} /> Source code</a>}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects({ openId, onOpenChange }) {
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [showAll, setShowAll] = useState(false);
  const open = projects.find((p) => p.id === openId) || null;

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return projects.filter((p) =>
      (cat === "all" || p.cat === cat) &&
      (!t || [p.title, p.kh, p.tagline, p.desc, ...p.stack].join(" ").toLowerCase().includes(t)));
  }, [cat, q]);
  const counts = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, c.id === "all" ? projects.length : projects.filter((p) => p.cat === c.id).length])), []);
  const LIMIT = 12;
  const shown = showAll || cat !== "all" || q ? list : list.slice(0, LIMIT);

  return (
    <section id="projects" className="section">
      <SectionHeader eyebrow="Projects" title={<>Everything I've <span className="grad-text">built</span></>}>
        {projects.length} projects across AI, full-stack, security, industry work and personal R&D. Filter, search, or open any card for details.
      </SectionHeader>

      <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
          {categories.map((c) => (
            <button
              key={c.id} role="tab" aria-selected={cat === c.id}
              onClick={() => { setCat(c.id); setShowAll(false); }}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${cat === c.id ? "text-black" : "text-gray-400 hover:text-white"}`}
            >
              {cat === c.id && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative">{c.label} <span className="opacity-50">{counts[c.id]}</span></span>
            </button>
          ))}
        </div>
        <label className="glass flex items-center gap-2 rounded-full px-4 py-2.5 lg:w-72">
          <Search size={16} className="text-gray-500" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search: Khmer, React, RAG…" aria-label="Search projects"
            className="w-full bg-transparent text-sm text-white placeholder:text-gray-500 focus:outline-none" />
        </label>
      </div>

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => <Card key={p.id} p={p} onOpen={(x) => onOpenChange(x.id)} />)}
        </AnimatePresence>
      </motion.div>
      {list.length === 0 && <p className="py-16 text-center text-gray-500">No project matches “{q}”.</p>}
      {shown.length < list.length && (
        <div className="mt-12 text-center">
          <button onClick={() => setShowAll(true)} className="btn-ghost">Show all {list.length} projects</button>
        </div>
      )}

      {createPortal(<AnimatePresence>{open && <Modal p={open} onClose={() => onOpenChange(null)} />}</AnimatePresence>, document.body)}
    </section>
  );
}
