import { useCallback, useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";
import Nav, { CommandPalette } from "./components/Nav";
import Hero from "./components/Hero";
import Collections from "./components/Collections";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Certificates from "./components/Certificates";
import About from "./components/About";
import Contact from "./components/Contact";
import { GithubIcon, LinkedInIcon, TelegramIcon } from "./components/ui";
import { profile } from "./data/profile";
import { projects } from "./data/projects";
import { certificates } from "./data/certificates";

/** Soft light that trails the cursor on devices with a mouse. */
function CursorGlow() {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 120, damping: 20 });
  const sy = useSpring(y, { stiffness: 120, damping: 20 });
  const [on] = useState(() => window.matchMedia("(pointer: fine)").matches);
  useEffect(() => {
    if (!on) return;
    const f = (e) => { x.set(e.clientX - 200); y.set(e.clientY - 200); };
    window.addEventListener("mousemove", f);
    return () => window.removeEventListener("mousemove", f);
  }, [on, x, y]);
  if (!on) return null;
  return (
    <motion.div aria-hidden="true" style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[1] h-[400px] w-[400px] rounded-full bg-cyan-400/[0.06] blur-3xl" />
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-10 text-sm text-gray-500 md:flex-row md:px-10">
        <p>© {new Date().getFullYear()} Sin Khun · <span className="font-khmer">ស៊ិន ឃុន</span> · Phnom Penh</p>
        <div className="flex items-center gap-4">
          <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-white"><GithubIcon size={18} /></a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-white"><LinkedInIcon size={18} /></a>
          <a href={profile.links.telegram} target="_blank" rel="noreferrer" aria-label="Telegram" className="hover:text-white"><TelegramIcon size={18} /></a>
          <a href="#home" className="ml-2 inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 hover:text-white"><ArrowUp size={14} /> Top</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [palette, setPalette] = useState(false);
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    const k = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPalette((v) => !v); }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const openProject = useCallback((id) => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => setOpenId(id), 450);
  }, []);

  const live = projects.filter((p) => p.status === "live" || p.status === "recorded").length;
  const stats = [
    { label: "Projects", value: projects.length },
    { label: "Live demos", value: live },
    { label: "Certificates", value: certificates.length },
  ];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink-950 font-sans text-gray-200">
      <div className="grain" aria-hidden="true" />
      <CursorGlow />
      <Nav onPalette={() => setPalette(true)} />
      <main className="relative z-[2]">
        <Hero stats={stats} />
        <Collections />
        <Services onOpen={openProject} />
        <Projects openId={openId} onOpenChange={setOpenId} />
        <Certificates />
        <About />
        <Contact />
      </main>
      <Footer />
      <CommandPalette open={palette} setOpen={setPalette} onProject={openProject} />
    </div>
  );
}
