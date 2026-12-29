export const profile = {
  name: "Sin Khun",
  short: "Khun",
  khmer: "ស៊ីន ឃុន",
  location: "Phnom Penh, Cambodia",
  roles: ["AI Engineer", "Full-Stack Developer", "Security Engineer"],
  intro:
    "I build AI, web and security tools for real problems in Cambodia: from rice-yield forecasts and a Khmer handwriting reader to a two-currency shop till and a scam-message checker. Everything you see here is live and can be tried in your browser.",
  email: "ks9397235@gmail.com",
  phone: "+855 97 587 5054",
  links: {
    github: "https://github.com/Khunboy168",
    linkedin: "https://www.linkedin.com/in/sin-khun-1a5a7a375",
    telegram: "https://t.me/SinKhun168",
    whatsapp: "https://wa.me/855975875054",
    huggingface: "https://huggingface.co/khunpsk",
  },
  cv: "/Sin-Khun-CV.html",
  api: "https://khun-portfolio-api.onrender.com/api/contact",
  // Email forwarding over HTTPS (Render's free plan blocks outgoing mail). Needs a one-time activation click from the inbox.
  formEndpoint: "https://formsubmit.co/ajax/ks9397235@gmail.com",
};

export const collections = [
  {
    id: "ai",
    title: "AI for Cambodia",
    count: 13,
    blurb: "One project for each course of the IBM AI Engineering certificate: machine learning, deep learning, NLP, fine-tuning, RLHF, RAG and agents.",
    live: "https://khunpsk-ai-for-cambodia.static.hf.space",
    img: "/shots/ai-site.jpg",
    accent: "from-cyan-400 to-sky-500",
  },
  {
    id: "fullstack",
    title: "Full-Stack for Cambodia",
    count: 5,
    blurb: "Five Django + React apps for shops, clinics, schools, local producers and shop owners. The real servers run inside your browser.",
    live: "https://khunpsk-full-stack-cambodia.static.hf.space",
    img: "/shots/fs-site.jpg",
    accent: "from-violet-400 to-fuchsia-500",
  },
  {
    id: "cyber",
    title: "Cyber Security for Cambodia",
    count: 5,
    blurb: "Five defensive tools: scam messages, fake KHQR codes, account takeover, a hacking lab with a website scanner, and server-log break-in detection.",
    live: "https://khunpsk-cyber-security-cambodia.static.hf.space",
    img: "/shots/cyber-site.jpg",
    accent: "from-emerald-400 to-teal-500",
  },
];

export const skills = [
  {
    title: "AI & Machine Learning",
    icon: "brain",
    items: ["Python", "scikit-learn", "TensorFlow / Keras", "PyTorch", "Transformers", "LoRA / QLoRA", "RLHF & DPO", "LangChain / LangGraph", "RAG", "AI agents (Gemini, Vertex AI)", "ONNX", "Ollama"],
  },
  {
    title: "Full-Stack Web",
    icon: "layers",
    items: ["React", "Next.js", "Angular", "Tailwind CSS", "Node / Express", "Laravel / PHP", "FastAPI", "MySQL", "MongoDB"],
  },
  {
    title: "Cyber Security",
    icon: "shield",
    items: ["Ethical hacking (CEH v12)", "OWASP Top 10", "Vulnerability assessment", "Log analysis & MITRE ATT&CK", "Secure coding", "Network security", "Kali Linux"],
  },
  {
    title: "Tools & Delivery",
    icon: "wrench",
    items: ["Git & GitHub Actions", "Docker", "Linux", "Vercel / Render", "Hugging Face Spaces", "Pyodide / WebAssembly", "Flutter", "Roblox / Luau"],
  },
];

export const marquee = [
  "Python", "PyTorch", "TensorFlow", "Transformers", "LangChain", "React", "Next.js", "Laravel", "Node.js",
  "FastAPI", "MySQL", "MongoDB", "Docker", "Tailwind", "ONNX", "Pyodide", "Flutter", "Kali Linux", "OWASP",
];

export const journey = [
  { date: "Oct 2024", title: "Network & Cybersecurity Foundation", text: "SALA CYBER certification: where the security path started." },
  { date: "Jul 2025", title: "Laravel & ethical hacking", text: "Mastering Laravel and PHP (Board Infinity), and HackerX Ethical Hacking & Cybersecurity." },
  { date: "Aug 2025", title: "Certified Ethical Hacking (v12)", text: "Four-course LearnKarts specialization on Coursera." },
  { date: "Nov 2025", title: "Meta Front-End & Full-Stack", text: "Meta Front-End Developer, Meta React, and the 10-course Meta Full-Stack Developer specialization." },
  { date: "Jan 2026", title: "Joined YAI TexLink", text: "AI Integration Developer since 5 January 2026: CCTV AI Face Scan, CE AI Motion and AI Media Post." },
  { date: "Mar–Apr 2026", title: "Google AI", text: "Google AI Professional Certificate, Google AI (7 courses) and Gemini Certified Student." },
  { date: "Apr 2026", title: "Cisco Ethical Hacker", text: "Cisco Networking Academy Ethical Hacker course completed." },
  { date: "Nov 2026", title: "IBM Deep Learning with Keras", text: "Introduction to Deep Learning & Neural Networks with Keras, part of the IBM AI Engineering path." },
  { date: "Dec 2026", title: "Google Cloud AI Agents", text: "12-course professional certificate: building, deploying and orchestrating AI agents on Google Cloud." },
  { date: "Dec 2026", title: "23 live projects for Cambodia", text: "13 AI projects (IBM AI Engineering), 5 full-stack apps and 5 cyber-security tools, all published with live demos." },
  { date: "Now", title: "AI Integration Developer & Trainer", text: "AI Integration Developer at YAI TexLink (TexLink Technologies) and Trainer at GK SMART Cambodia." },
];

export const services = [
  { icon: "Bot", title: "AI chatbots & assistants", text: "A chatbot for your website or Telegram that answers from your own documents, prices or policies, and hands hard questions to a person.", tags: ["RAG", "LangChain", "Telegram"], proof: ["chbab", "chumnuoy", "kasekor"] },
  { icon: "BrainCircuit", title: "Custom AI models", text: "Prediction, image recognition and Khmer-language models trained on your data, delivered as a simple web page your team can use.", tags: ["PyTorch", "Keras", "scikit-learn"], proof: ["cassavaguard", "aksar", "scamshield"] },
  { icon: "Store", title: "Business web apps", text: "POS, stock, booking, school and clinic systems with logins, roles, reports and two currencies (USD and riel).", tags: ["React", "Laravel", "MySQL"], proof: ["hangpos", "sala", "sokhacare"] },
  { icon: "Globe", title: "Websites & landing pages", text: "Fast, modern websites that look good on phones and are easy to find on Google, in Khmer or English.", tags: ["React", "Next.js", "SEO"], proof: ["phsar", "setec-site"] },
  { icon: "ShieldCheck", title: "Website security checks", text: "A check of your own website or app for common weaknesses (OWASP Top 10), with a plain-language report and fixes.", tags: ["OWASP", "Pen testing", "Hardening"], proof: ["robang", "yam", "kampeng"] },
  { icon: "Workflow", title: "Automation & integrations", text: "Connect your tools: APIs, dashboards, Telegram bots and scheduled reports, so repetitive work runs by itself.", tags: ["APIs", "Dashboards", "Bots"], proof: ["media-post", "ai-face-scan"] },
];

export const process = [
  { icon: "MessageCircle", title: "Talk", text: "Tell me the problem on Telegram, WhatsApp or email, in Khmer or English." },
  { icon: "FileText", title: "Plan & quote", text: "You get a short written plan, timeline and fixed price before any work starts." },
  { icon: "Rocket", title: "Build & demo", text: "Regular demos you can click through, so you see progress and can change direction early." },
  { icon: "LifeBuoy", title: "Launch & handover", text: "Deployed live, with the code, a short guide and help after launch." },
];

export const sections = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];
