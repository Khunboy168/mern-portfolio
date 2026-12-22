import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Command, CornerDownLeft, FileText, Menu, Search, X } from "lucide-react";
import { projects } from "../data/projects";
import { profile, sections } from "../data/profile";
import { ease } from "./fx";

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const ids = ["home", ...sections.map((s) => s.id), "skills"];
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id === "skills" ? "about" : e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return active;
}

function Palette({ setOpen, onProject }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef(null);
  const items = useMemo(() => {
    const all = [
      ...sections.map((s) => ({ kind: "Go to", label: s.label, run: () => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" }) })),
      ...projects.map((p) => ({ kind: "Project", label: p.title, hint: p.tagline, run: () => onProject(p.id) })),
      { kind: "Open", label: "CV", run: () => window.open(profile.cv, "_blank", "noopener") },
      { kind: "Open", label: "GitHub", run: () => window.open(profile.links.github, "_blank", "noopener") },
      { kind: "Open", label: "LinkedIn", run: () => window.open(profile.links.linkedin, "_blank", "noopener") },
      { kind: "Copy", label: "Email address", hint: profile.email, run: () => navigator.clipboard?.writeText(profile.email) },
    ];
    const t = q.trim().toLowerCase();
    return t ? all.filter((i) => `${i.kind} ${i.label} ${i.hint || ""}`.toLowerCase().includes(t)) : all;
  }, [q, onProject]);

  useEffect(() => { const t = setTimeout(() => input.current?.focus(), 30); return () => clearTimeout(t); }, []);

  const run = (i) => { setOpen(false); setTimeout(() => i?.run(), 60); };
  const onKey = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, items.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    if (e.key === "Enter") run(items[sel]);
    if (e.key === "Escape") setOpen(false);
  };
  useEffect(() => { document.getElementById(`cmd-${sel}`)?.scrollIntoView({ block: "nearest" }); }, [sel]);

  return (
        <motion.div className="fixed inset-0 z-[95] flex items-start justify-center bg-black/60 p-4 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
          <motion.div role="dialog" aria-modal="true" aria-label="Command menu" onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: -16, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease }}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-ink-900/95 shadow-2xl">
            <div className="flex items-center gap-3 border-b border-white/10 px-4">
              <Search size={18} className="text-gray-500" />
              <input ref={input} value={q} onChange={(e) => { setQ(e.target.value); setSel(0); }} onKeyDown={onKey}
                placeholder="Jump to a section or project…" aria-label="Search"
                className="h-14 w-full bg-transparent text-white placeholder:text-gray-500 focus:outline-none" />
              <kbd className="rounded border border-white/15 px-1.5 py-0.5 text-[10px] text-gray-400">ESC</kbd>
            </div>
            <ul className="max-h-[50vh] overflow-y-auto p-2" role="listbox">
              {items.map((i, k) => (
                <li key={`${i.kind}-${i.label}`} id={`cmd-${k}`} role="option" aria-selected={k === sel}
                  onMouseEnter={() => setSel(k)} onClick={() => run(i)}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 ${k === sel ? "bg-white/10" : ""}`}>
                  <span className="w-16 shrink-0 text-[11px] uppercase tracking-wider text-gray-500">{i.kind}</span>
                  <span className="truncate font-medium text-white">{i.label}</span>
                  {i.hint && <span className="hidden truncate text-sm text-gray-500 sm:inline">{i.hint}</span>}
                  {k === sel && <CornerDownLeft size={14} className="ml-auto shrink-0 text-gray-400" />}
                </li>
              ))}
              {items.length === 0 && <li className="px-3 py-6 text-center text-sm text-gray-500">Nothing found.</li>}
            </ul>
          </motion.div>
        </motion.div>
  );
}

export function CommandPalette({ open, setOpen, onProject }) {
  return <AnimatePresence>{open && <Palette setOpen={setOpen} onProject={onProject} />}</AnimatePresence>;
}

export default function Nav({ onPalette }) {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 30);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => { document.body.style.overflow = menu ? "hidden" : ""; }, [menu]);

  return (
    <>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-violet-400 to-pink-400" />
      <header className={`fixed inset-x-0 top-0 z-[60] transition-all duration-300 ${scrolled ? "py-3" : "py-5"}`}>
        <nav className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 transition-all duration-300 md:px-6 ${scrolled ? "glass mx-3 py-2 shadow-lg shadow-black/30 md:mx-auto" : "py-2"}`}
          aria-label="Main">
          <a href="#home" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-white">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 text-sm font-black text-black">SK</span>
            <span className="hidden sm:inline">Sin Khun<span className="text-cyan-300">.</span></span>
          </a>
          <ul className="hidden items-center gap-1 md:flex">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${active === s.id ? "text-white" : "text-gray-400 hover:text-white"}`}>
                  {active === s.id && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/10" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                  <span className="relative">{s.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <button onClick={onPalette} className="hidden items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-sm text-gray-400 hover:border-white/30 hover:text-white sm:flex" aria-label="Open command menu (Ctrl+K)">
              <Search size={15} /> <kbd className="flex items-center gap-0.5 text-xs"><Command size={12} />K</kbd>
            </button>
            <a href="#contact" className="hidden rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-cyan-300 md:inline-flex">Hire me</a>
            <button onClick={() => setMenu(true)} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white md:hidden" aria-label="Open menu"><Menu size={20} /></button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menu && (
          <motion.div className="fixed inset-0 z-[85] flex flex-col bg-ink-950/98 p-6 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="flex justify-end">
              <button onClick={() => setMenu(false)} className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-white" aria-label="Close menu"><X /></button>
            </div>
            <ul className="mt-10 space-y-2">
              {sections.map((s, i) => (
                <motion.li key={s.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i, ease }}>
                  <a href={`#${s.id}`} onClick={() => setMenu(false)} className="flex items-center justify-between border-b border-white/5 py-4 font-display text-4xl font-bold text-white">
                    {s.label} <ArrowUpRight className="text-gray-600" />
                  </a>
                </motion.li>
              ))}
            </ul>
            <a href={profile.cv} target="_blank" rel="noreferrer" className="btn-ghost mt-auto justify-center"><FileText size={18} /> View CV</a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
