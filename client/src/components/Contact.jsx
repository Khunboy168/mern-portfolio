import { useEffect, useState } from "react";
import axios from "axios";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Loader2, Mail, Phone, Send } from "lucide-react";
import { profile } from "../data/profile";
import { LinkedInIcon, Reveal, SectionHeader, TelegramIcon, WhatsAppIcon } from "./ui";

function CopyEmail() {
  const [done, setDone] = useState(false);
  return (
    <button
      onClick={async () => {
        try { await navigator.clipboard.writeText(profile.email); setDone(true); setTimeout(() => setDone(false), 1800); } catch { /* clipboard blocked */ }
      }}
      className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 text-gray-400 hover:text-white"
      aria-label="Copy email address" title="Copy email"
    >
      {done ? <Check size={15} className="text-emerald-300" /> : <Copy size={15} />}
    </button>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [state, setState] = useState("idle"); // idle | sending | sent | error
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  // The free server sleeps when idle and needs up to a minute to wake.
  // Wake it as soon as someone opens the site, so it is ready by the time they write.
  useEffect(() => {
    fetch(profile.api.replace(/\/api\/contact$/, "/api/health"), { mode: "cors" }).catch(() => {});
  }, []);

  // Route 1: email forwarding over HTTPS (FormSubmit). Route 2: my own API, which also stores
  // the message when its database is up. Either one succeeding counts as delivered.
  const viaForwarder = async () => {
    const r = await axios.post(profile.formEndpoint, {
      name: form.name, email: form.email, message: form.message,
      _subject: `Portfolio message from ${form.name}`, _template: "table", _captcha: "false",
    }, { timeout: 20000, headers: { Accept: "application/json" } });
    return String(r.data?.success) === "true";
  };
  const viaApi = async () => {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const r = await axios.post(profile.api, form, { timeout: 60000 });
        if (r.status >= 200 && r.status < 300) return true;
      } catch (err) {
        if (err.response && err.response.status < 500) return false; // bad input: retrying won't help
      }
    }
    return false;
  };

  const submit = async (e) => {
    e.preventDefault();
    setState("sending");
    const ok = await viaForwarder().catch(() => false) || await viaApi();
    if (ok) { setState("sent"); setForm({ name: "", email: "", message: "" }); }
    else setState("error");
  };

  const channels = [
    { Icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}`, extra: <CopyEmail /> },
    { Icon: TelegramIcon, label: "Telegram", value: "@SinKhun168", href: profile.links.telegram },
    { Icon: WhatsAppIcon, label: "WhatsApp", value: profile.phone, href: profile.links.whatsapp },
    { Icon: LinkedInIcon, label: "LinkedIn", value: "Sin Khun", href: profile.links.linkedin },
  ];

  return (
    <section id="contact" className="relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[140px]" />
      <div className="section">
        <SectionHeader eyebrow="Contact" title={<>Let's build something <span className="grad-text">useful</span></>}>
          A job, a freelance project, or a security question about your own website: send a message and I'll reply within a day or two.
        </SectionHeader>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-3">
            {channels.map(({ Icon, label, value, href, extra }, i) => (
              <Reveal key={label} delay={i * 0.05}>
                <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-cyan-300/40">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/5 text-cyan-300"><Icon size={20} /></span>
                  <a href={href} target="_blank" rel="noreferrer" className="min-w-0 flex-1">
                    <p className="text-xs uppercase tracking-wider text-gray-500">{label}</p>
                    <p className="truncate font-semibold text-white group-hover:text-cyan-200">{value}</p>
                  </a>
                  {extra}
                </div>
              </Reveal>
            ))}
            <Reveal>
              <p className="flex items-center gap-2 pt-2 text-sm text-gray-500"><Phone size={14} /> Phnom Penh, Cambodia · UTC+7</p>
            </Reveal>
          </div>

          <Reveal>
            <form onSubmit={submit} className="glass space-y-4 rounded-3xl p-6 md:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm text-gray-400">Name</span>
                  <input required maxLength={100} value={form.name} onChange={set("name")} autoComplete="name"
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-gray-600 focus:border-cyan-400 focus:outline-none" placeholder="Your name" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm text-gray-400">Email</span>
                  <input required type="email" maxLength={200} value={form.email} onChange={set("email")} autoComplete="email"
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-gray-600 focus:border-cyan-400 focus:outline-none" placeholder="you@example.com" />
                </label>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-sm text-gray-400">Message</span>
                <textarea required rows={5} maxLength={4000} value={form.message} onChange={set("message")}
                  className="w-full resize-none rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-gray-600 focus:border-cyan-400 focus:outline-none" placeholder="Tell me about your project or role…" />
              </label>
              <button type="submit" disabled={state === "sending"}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-violet-400 to-pink-400 py-3.5 font-bold text-black transition hover:brightness-110 disabled:opacity-60">
                {state === "sending" ? <><Loader2 size={18} className="animate-spin" /> Sending…</> : <>Send message <Send size={17} className="transition group-hover:translate-x-1" /></>}
              </button>
              <AnimatePresence>
                {state === "sent" && (
                  <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="status"
                    className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-3 text-center text-sm text-emerald-300">
                    Thank you! Your message was sent. I'll get back to you soon.
                  </motion.p>
                )}
                {state === "error" && (
                  <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="alert"
                    className="rounded-xl border border-red-400/30 bg-red-400/10 p-3 text-center text-sm text-red-300">
                    The message couldn't be sent from here.{" "}
                    <a className="font-semibold text-white underline underline-offset-2"
                      href={`mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio message from ${form.name}`)}&body=${encodeURIComponent(`${form.message}\n\n${form.name} <${form.email}>`)}`}>
                      Send it by email instead
                    </a>{" "}
                    or message me on Telegram.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
