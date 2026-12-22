import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Brain, FileText, Layers, MapPin, Shield } from "lucide-react";
import { profile } from "../data/profile";
import { GithubIcon, LinkedInIcon, Magnetic, TelegramIcon, WhatsAppIcon } from "./ui";
import { ease } from "./fx";

/** Drifting points that link up near each other and reach toward the cursor. */
function NetworkCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, pts = [];
    const mouse = { x: -9999, y: -9999 };
    const colors = ["34,211,238", "167,139,250", "244,114,182"];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(110, (w * h) / 14000));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6, c: colors[(Math.random() * colors.length) | 0],
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        if (!reduce) { p.x += p.vx; p.y += p.vy; }
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.hypot(dx, dy);
        if (d < 180 && !reduce) { p.x += dx * 0.004; p.y += dy * 0.004; }
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 120) {
            ctx.strokeStyle = `rgba(${a.c},${(1 - d / 120) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 180) {
          ctx.strokeStyle = `rgba(${a.c},${(1 - md / 180) * 0.5})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.fillStyle = `rgba(${a.c},0.85)`;
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    const onMove = (e) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const onLeave = () => { mouse.x = mouse.y = -9999; };
    resize(); draw();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}

function RotatingRole() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-flex h-[1.2em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={i}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.55, ease }}
          className="grad-text whitespace-nowrap"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Portrait() {
  const orbit = [
    { Icon: Brain, label: "AI", cls: "text-cyan-300", pos: "left-[-6%] top-[18%]" },
    { Icon: Layers, label: "Web", cls: "text-violet-300", pos: "right-[-8%] top-[40%]" },
    { Icon: Shield, label: "Security", cls: "text-emerald-300", pos: "right-[-4%] bottom-[16%]" },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 1.1, delay: 0.3, ease }}
      className="relative mx-auto aspect-[4/5] w-64 sm:w-72 lg:w-80"
    >
      <div className="absolute -inset-10 rounded-full bg-gradient-to-br from-cyan-500/25 via-violet-500/20 to-pink-500/20 blur-3xl" />
      <div className="absolute -inset-[3px] overflow-hidden rounded-[2.2rem]">
        <div className="absolute -inset-[60%] animate-spin-slow bg-[conic-gradient(from_0deg,#22d3ee,#a78bfa,#f472b6,transparent_70%,#22d3ee)]" />
      </div>
      <div className="relative h-full overflow-hidden rounded-[2rem] bg-ink-900">
        <img src="/khun.webp" alt="Sin Khun" className="h-full w-full object-cover" width="700" height="940" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-16">
          <p className="font-khmer text-lg text-white">{profile.khmer}</p>
          <p className="flex items-center gap-1 text-xs text-gray-300"><MapPin size={12} /> {profile.location}</p>
        </div>
      </div>
      {orbit.map(({ Icon, label, cls, pos }, k) => (
        <motion.div
          key={label}
          className={`glass absolute ${pos} flex items-center gap-2 rounded-2xl px-3 py-2 text-sm font-semibold shadow-xl shadow-black/40`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: [0, -8, 0] }}
          transition={{ opacity: { delay: 0.9 + k * 0.15 }, y: { duration: 4 + k, repeat: Infinity, ease: "easeInOut" } }}
        >
          <Icon size={16} className={cls} /> <span className="text-white">{label}</span>
        </motion.div>
      ))}
    </motion.div>
  );
}

export default function Hero({ stats }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 120]);
  const fade = useTransform(scrollY, [0, 500], [1, 0]);
  const words = profile.name.split("");

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pt-24">
      <div className="grid-bg absolute inset-0" />
      <NetworkCanvas />
      <div className="pointer-events-none absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-violet-600/15 blur-[120px]" />

      <motion.div style={{ y, opacity: fade }} className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 md:px-10 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="glass mb-7 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-gray-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to jobs and freelance work
          </motion.div>

          <h1 className="font-display text-[3.2rem] font-bold leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl">
            <span className="sr-only">{profile.name}</span>
            <span aria-hidden="true">
              {words.map((ch, k) => (
                <motion.span
                  key={k}
                  className="inline-block"
                  initial={{ opacity: 0, y: 60, rotateX: -80 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 + k * 0.045, ease }}
                >
                  {ch === " " ? "\u00a0" : ch}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-5 font-display text-2xl font-semibold text-gray-200 sm:text-4xl"
          >
            <RotatingRole />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85, ease }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-gray-400"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1, ease }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Magnetic href="#projects" className="btn-primary group">
              See the projects <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Magnetic>
            <Magnetic href={profile.cv} target="_blank" rel="noreferrer" className="btn-ghost">
              <FileText size={18} /> CV
            </Magnetic>
            <div className="ml-1 flex items-center gap-2">
              {[
                [profile.links.github, GithubIcon, "GitHub"],
                [profile.links.linkedin, LinkedInIcon, "LinkedIn"],
                [profile.links.telegram, TelegramIcon, "Telegram"],
                [profile.links.whatsapp, WhatsAppIcon, "WhatsApp"],
              ].map(([href, Icon, label]) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-gray-300 transition hover:-translate-y-0.5 hover:border-cyan-300/60 hover:text-cyan-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-6"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-xs uppercase tracking-wider text-gray-500">{s.label}</dt>
                <dd className="font-display text-3xl font-bold text-white">{s.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <Portrait />
      </motion.div>

      <motion.a
        href="#work"
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-gray-500 hover:text-white md:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown />
      </motion.a>
    </section>
  );
}
