# EduCloud — Landing Page

A modern, responsive marketing landing page for the **EduCloud** school-management portal,
built with **Next.js 14 (App Router)** and **Tailwind CSS**. It showcases every feature in the
platform: student directory, teachers, school houses, extracurricular activities, homework
calendar, syllabus, classes, and the full administrative suite (fees, attendance, exams, transport,
hostel, payroll, and more).

## Run it

```bash
cd landing
npm install
npm run dev
```

Then open http://localhost:3000

## Build for production

```bash
npm run build
npm start
```

## Structure

- `app/page.jsx` — the full landing page (Hero, Stats, Features, Spotlight, Modules, Roles, CTA, Footer)
- `app/layout.jsx` — root layout + SEO metadata
- `app/globals.css` — Tailwind + custom animations
- `components/Navbar.jsx` — sticky, responsive nav (client component)
- `components/Reveal.jsx` — scroll-reveal wrapper (client component)
- `tailwind.config.js` — brand palette (matches the app's indigo/violet theme)

## "Launch Portal" link

All the **Launch Portal** buttons open the EduCloud login page. The default is the local app:

```
https://localhost:7213/Home/Login
```

To point them somewhere else (e.g. a deployed URL), copy `.env.local.example` to `.env.local`
and set:

```
NEXT_PUBLIC_PORTAL_URL=https://your-domain.com/Home/Login
```

Then restart `npm run dev` (or rebuild).

## WhatsApp enquiry

A floating WhatsApp button (and an "Enquire on WhatsApp" button in the closing CTA) open a chat
with a pre-filled message. Set **your** number in `.env.local`:

```
NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210
```

Use international format, **digits only** — country code + number, no `+`, spaces or dashes.

## Notes

- Icons: [lucide-react](https://lucide.dev)
- No external fonts/CDNs — safe to build offline after `npm install`.
- This is a standalone project; it lives beside the ASP.NET app and does not affect its build.
