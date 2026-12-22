import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { certFilters, certificates } from "../data/certificates";
import { SectionHeader } from "./ui";
import { ease, spotlightMove } from "./fx";

const TONE = { ai: "text-cyan-300", web: "text-violet-300", security: "text-emerald-300" };

function Lightbox({ list, index, setIndex }) {
  const c = list[index];
  const go = useCallback((d) => setIndex((i) => (i + d + list.length) % list.length), [list.length, setIndex]);
  useEffect(() => {
    const k = (e) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = prev; };
  }, [go, setIndex]);
  return (
    <motion.div className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-black/90 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIndex(null)}
      role="dialog" aria-modal="true" aria-label={c.title}>
      <button onClick={() => setIndex(null)} aria-label="Close" className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white hover:text-black"><X /></button>
      <button onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous" className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white hover:text-black md:left-8"><ChevronLeft /></button>
      <button onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next" className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white hover:text-black md:right-8"><ChevronRight /></button>
      <AnimatePresence mode="wait">
        <motion.img key={c.file} src={`/certs/${c.file}.webp`} alt={c.title} onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.3, ease }}
          className="max-h-[78vh] max-w-[88vw] rounded-xl object-contain shadow-2xl" />
      </AnimatePresence>
      <div className="mt-5 text-center" onClick={(e) => e.stopPropagation()}>
        <p className="font-display text-xl font-bold text-white">{c.title}</p>
        <p className="text-sm text-gray-400">{c.issuer}{c.date && ` · ${c.date}`} · {index + 1} / {list.length}</p>
        {c.verify && <a href={c.verify} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-cyan-300 hover:text-white"><BadgeCheck size={16} /> Verify on {c.verify.includes("credly") ? "Credly" : "Coursera"}</a>}
      </div>
    </motion.div>
  );
}

export default function Certificates() {
  const [f, setF] = useState("all");
  const [index, setIndex] = useState(null);
  const list = useMemo(() => certificates.filter((c) => f === "all" || c.cat === f), [f]);
  const issuers = new Set(certificates.map((c) => c.issuer.split(" · ")[0])).size;

  return (
    <section id="certificates" className="relative border-y border-white/5 bg-ink-900/60">
      <div className="section">
        <SectionHeader eyebrow="Certificates" title={<>{certificates.length} certificates from <span className="grad-text">{issuers} issuers</span></>}>
          Google, Meta, Cisco and more. Click any certificate to see it full size; use the arrow keys to flip through.
        </SectionHeader>

        <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Certificate filters">
          {certFilters.map((c) => (
            <button key={c.id} role="tab" aria-selected={f === c.id} onClick={() => setF(c.id)}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${f === c.id ? "text-black" : "text-gray-400 hover:text-white"}`}>
              {f === c.id && <motion.span layoutId="cert-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative">{c.label}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((c, i) => (
              <motion.button
                layout key={c.file} onClick={() => setIndex(i)} onMouseMove={spotlightMove}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: Math.min(i * 0.03, 0.3), ease }}
                className="spotlight group flex flex-col rounded-2xl border border-white/10 bg-ink-950 p-2 text-left"
              >
                <div className="relative overflow-hidden rounded-xl bg-white">
                  <img src={`/certs/${c.file}-sm.webp`} alt={c.title} loading="lazy" className="aspect-[4/3] w-full object-contain transition duration-500 group-hover:scale-105" />
                  <span className="absolute inset-0 grid place-items-center bg-black/0 text-white opacity-0 transition group-hover:bg-black/40 group-hover:opacity-100"><ZoomIn /></span>
                </div>
                <div className="p-3">
                  <p className={`text-[11px] font-semibold uppercase tracking-widest ${TONE[c.cat]}`}>{c.issuer}</p>
                  <p className="mt-1 font-semibold leading-snug text-white">{c.title}</p>
                  <p className="mt-1 flex items-center gap-2 text-xs text-gray-500">
                    {c.date}
                    {c.verify && <span className="inline-flex items-center gap-0.5 text-emerald-300/80"><BadgeCheck size={12} /> Verifiable</span>}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      {createPortal(<AnimatePresence>{index !== null && <Lightbox list={list} index={index} setIndex={setIndex} />}</AnimatePresence>, document.body)}
    </section>
  );
}
