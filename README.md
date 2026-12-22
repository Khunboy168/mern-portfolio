# Sin Khun · Portfolio

Live: **https://mern-portfolio-swart-ten.vercel.app**

A single-page portfolio for my AI, full-stack and cyber-security work: 42 projects (25 with a live or recorded demo) and 16 certificates.

## What's inside

- **Hero** with an interactive particle network, rotating roles and an animated portrait.
- **Featured collections**: AI for Cambodia (13), Full-Stack for Cambodia (5), Cyber Security for Cambodia (5), all live.
- **Projects**: filter by category, search, and open any card for details and links. Thumbnails are real screenshots of the live demos.
- **Certificates**: filter by area and view them full size in a lightbox (arrow keys to flip through).
- **CV**: `client/public/Sin-Khun-CV.html` (print-ready) and `Sin-Khun-CV.pdf`, made from it with Edge: `msedge --headless --no-pdf-header-footer --print-to-pdf=Sin-Khun-CV.pdf http://localhost:5190/Sin-Khun-CV.html`.
- **About**: journey timeline, skills, and a contact form with an email fallback.
- **Command menu**: press `Ctrl + K` (or `⌘ K`) to jump to any section or project.
- Respects *reduced motion*, works on phones, and loads WebP images.

## Edit the content

Everything shown on the page lives in three files, so updating the portfolio needs no component changes:

| File | What it holds |
|---|---|
| `client/src/data/profile.js` | name, intro, links, collections, skills, journey |
| `client/src/data/projects.js` | every project card |
| `client/src/data/certificates.js` | every certificate |

**Add a certificate:** put the image in `F:\Portfolio\certificates`, make the two WebP sizes (`client/public/certs/<name>.webp` at about 1800 px and `<name>-sm.webp` at about 640 px), then add a line to `certificates.js`.

**Refresh the project screenshots:** `node tools/shots.mjs` (uses headless Edge or Chrome; the list is `tools/shots.json`). `node tools/shots.mjs og` remakes the social preview and needs the dev server running.

## Run it

```bash
cd client
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in client/dist
```

The `server/` folder is the Express + MongoDB API behind the contact form (`POST /api/contact`). It needs `MONGODB_URI`, `EMAIL_USER` and `EMAIL_PASS` in `server/.env` (never committed).

Stack: React 19, Vite, Tailwind CSS, Framer Motion, lucide-react; Express, Mongoose and Nodemailer on the server.
