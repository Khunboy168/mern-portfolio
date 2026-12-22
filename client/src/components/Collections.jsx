import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { collections, marquee } from "../data/profile";
import { Reveal, SectionHeader } from "./ui";
import { useTilt } from "./fx";

function CollectionCard({ c, i }) {
  const tilt = useTilt(5);
  return (
    <Reveal delay={i * 0.08}>
      <motion.a
        href={c.live}
        target="_blank"
        rel="noreferrer"
        {...tilt}
        className="spotlight group block h-full rounded-3xl border border-white/10 bg-ink-900 p-3"
      >
        <div className="relative overflow-hidden rounded-2xl">
          <img src={c.img} alt={`${c.title} site`} loading="lazy" className="aspect-[16/10] w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/10 to-transparent" />
          <span className={`absolute left-4 top-4 rounded-full bg-gradient-to-r ${c.accent} px-3 py-1 text-xs font-bold text-black`}>
            {c.count} live {c.count === 1 ? "project" : "projects"}
          </span>
        </div>
        <div className="p-4 pt-5">
          <h3 className="flex items-center justify-between gap-3 font-display text-2xl font-bold text-white">
            {c.title}
            <ArrowUpRight className="shrink-0 text-gray-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-gray-400">{c.blurb}</p>
        </div>
      </motion.a>
    </Reveal>
  );
}

export default function Collections() {
  return (
    <section id="work" className="relative">
      <div className="section pb-10">
        <SectionHeader eyebrow="Featured collections" title={<>23 projects for Cambodia, <span className="grad-text">all live</span></>}>
          Three portfolios built course by course: every project starts from a real local problem, uses real data where it can,
          and says honestly where it falls short. Open any of them and try it in your browser.
        </SectionHeader>
        <div className="grid gap-6 md:grid-cols-3">
          {collections.map((c, i) => <CollectionCard key={c.id} c={c} i={i} />)}
        </div>
      </div>

      <div className="mask-fade-x overflow-hidden border-y border-white/5 py-6" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-2xl font-semibold text-white/25">
          {[...marquee, ...marquee].map((t, k) => (
            <span key={k} className="flex items-center gap-10">
              {t} <span className="text-cyan-400/50">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
