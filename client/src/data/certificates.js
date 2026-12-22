// file: name of the image in /public/certs (a "-sm" thumbnail sits beside each one)
export const certFilters = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI" },
  { id: "web", label: "Web development" },
  { id: "security", label: "Cyber security" },
];

export const certificates = [
  { file: "google-AI-professional-badge", title: "Google AI Professional Certificate", issuer: "Google · Coursera", date: "Apr 2026", cat: "ai", verify: "https://www.credly.com/go/vNtdhypR" },
  { file: "google-AI", title: "Google AI (7 courses)", issuer: "Google · Coursera", date: "Mar 2026", cat: "ai" },
  { file: "gemini-certified-student", title: "Gemini Certified Student", issuer: "Google for Education", date: "Mar 2026", cat: "ai" },
  { file: "CEH", title: "Ethical Hacker", issuer: "Cisco Networking Academy", date: "Apr 2026", cat: "security" },
  { file: "CEH-completed", title: "Ethical Hacker: Course Completion", issuer: "Cisco Networking Academy", date: "Apr 2026", cat: "security" },
  { file: "certificate-ceh-v1", title: "Certified Ethical Hacking (v12)", issuer: "LearnKarts · Coursera", date: "Aug 2025", cat: "security" },
  { file: "cybersecurity-and-ethical-hacking", title: "Ethical Hacking & Cybersecurity", issuer: "HackerX", date: "Jul 2025", cat: "security" },
  { file: "network-and-cybersecurity-foundation", title: "Network & Cybersecurity Foundation", issuer: "SALA CYBER", date: "Oct 2024", cat: "security" },
  { file: "meta-full-stack-developer", title: "Meta Full-Stack Developer (10 courses)", issuer: "Meta · Coursera", date: "Nov 2025", cat: "web" },
  { file: "meta-font-end", title: "Meta Front-End Developer (9 courses)", issuer: "Meta · Coursera", date: "Nov 2025", cat: "web" },
  { file: "meta-front-end-badge", title: "Meta Front-End Developer Badge", issuer: "Meta · Credly", date: "Nov 2025", cat: "web", verify: "https://www.credly.com/go/9XSY3XAQ" },
  { file: "meta-react", title: "Meta React", issuer: "Meta · Coursera", date: "Nov 2025", cat: "web" },
  { file: "php-laravel-certificate", title: "Mastering Laravel Framework and PHP", issuer: "Board Infinity · Coursera", date: "Jul 2025", cat: "web" },
  { file: "react-certificate", title: "React Development", issuer: "Master IT", date: "", cat: "web" },
];
