import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import WhatsAppButton from "@/components/WhatsAppButton";
import { PORTAL_URL, whatsappUrl } from "@/lib/config";
import {
  GraduationCap,
  Users,
  UserCog,
  Shield,
  Trophy,
  CalendarDays,
  BookOpen,
  Layers,
  ClipboardCheck,
  CalendarClock,
  FileText,
  Wallet,
  Bus,
  Building2,
  Boxes,
  BellRing,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Filter,
  Camera,
  ShieldCheck,
  Music,
  Star,
  Bot,
  MessageCircle,
  Send,
  Database,
  Lock,
  Server,
  Rocket,
  UserPlus,
  Settings2,
  HelpCircle,
  Check,
  Zap,
} from "lucide-react";

/* ---------------------------------------------------------------- Hero */
function Hero() {
  return (
    <section id="top" className="relative overflow-hidden grid-bg pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-brand-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-violet-300/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-700">
                <Sparkles className="h-3.5 w-3.5" /> All-in-one school platform
              </span>
            </Reveal>
            <Reveal delay={60}>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Run your entire school from{" "}
                <span className="gradient-text">one cloud portal</span>
              </h1>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
                EducationCloud brings students, teachers, houses, extracurriculars, homework, exams and
                fees together — with role-based access for admins, teachers and students, and a
                clean, modern experience on every screen.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-soft transition hover:opacity-90"
                >
                  Launch portal <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-brand-400 hover:text-brand-600"
                >
                  Explore features
                </a>
              </div>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-500">
                {["AI-guided assistant", "4 role types", "15+ modules", "Multi-organization"].map((t) => (
                  <span key={t} className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand-500" /> {t}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={160} className="lg:pl-6">
            <HeroMock />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function HeroMock() {
  return (
    <div className="relative">
      <div className="animate-floaty rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl shadow-brand-500/10">
        <div className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-brand-600 to-brand-500 px-5 py-4 text-white">
          <div className="flex items-center gap-2 font-bold">
            <GraduationCap className="h-5 w-5" /> The Education Portal
          </div>
          <BellRing className="h-5 w-5 opacity-90" />
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            { k: "Students", v: "1,240", c: "from-indigo-500 to-violet-500" },
            { k: "Teachers", v: "86", c: "from-sky-500 to-blue-600" },
            { k: "Houses", v: "4", c: "from-fuchsia-500 to-pink-600" },
          ].map((s) => (
            <div key={s.k} className="rounded-2xl border border-slate-100 bg-slate-50 p-3.5">
              <div className={`h-1.5 w-8 rounded-full bg-gradient-to-r ${s.c}`} />
              <div className="mt-2.5 text-2xl font-extrabold text-slate-900">{s.v}</div>
              <div className="text-xs font-semibold text-slate-500">{s.k}</div>
            </div>
          ))}
        </div>

        <div className="mt-3 rounded-2xl border border-slate-100 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-bold text-slate-700">Homework · This week</span>
            <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-bold text-brand-600">
              Calendar
            </span>
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: 21 }).map((_, i) => {
              const active = [4, 9, 12, 16].includes(i);
              const today = i === 12;
              return (
                <div
                  key={i}
                  className={`flex h-8 items-center justify-center rounded-lg text-[11px] font-semibold ${
                    today
                      ? "bg-brand-600 text-white"
                      : active
                      ? "bg-brand-100 text-brand-700"
                      : "bg-slate-50 text-slate-400"
                  }`}
                >
                  {i + 1}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="animate-floaty-slow absolute -bottom-6 -left-6 hidden rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xl sm:flex sm:items-center sm:gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
          <ClipboardCheck className="h-5 w-5" />
        </span>
        <div>
          <div className="text-sm font-bold text-slate-800">Attendance</div>
          <div className="text-xs font-semibold text-emerald-600">96% present today</div>
        </div>
      </div>

      <div className="animate-floaty absolute -right-4 top-10 hidden rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xl md:flex md:items-center md:gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-fuchsia-100 text-fuchsia-600">
          <Trophy className="h-5 w-5" />
        </span>
        <div>
          <div className="text-sm font-bold text-slate-800">Blue House</div>
          <div className="text-xs font-semibold text-slate-500">+10 points</div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- Stats */
function Stats() {
  const items = [
    { v: "1", k: "Unified portal" },
    { v: "4", k: "Role types" },
    { v: "15+", k: "Modules" },
    { v: "∞", k: "Organizations" },
  ];
  return (
    <section className="border-y border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-10 sm:grid-cols-4 lg:px-8">
        {items.map((s, i) => (
          <Reveal key={s.k} delay={i * 60} className="text-center">
            <div className="text-4xl font-extrabold gradient-text">{s.v}</div>
            <div className="mt-1 text-sm font-semibold uppercase tracking-wide text-slate-500">
              {s.k}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- Features */
const FEATURES = [
  {
    icon: Users,
    title: "Student Directory",
    color: "from-indigo-500 to-violet-500",
    points: [
      "Paginated, fast even at scale",
      "Dynamic Class → Section filters",
      "Rich profile cards + detail view",
      "Reassign class/section in one click",
    ],
  },
  {
    icon: UserCog,
    title: "Teacher Management",
    color: "from-sky-500 to-blue-600",
    points: [
      "Profile photos with upload",
      "Qualifications & specialization",
      "Class-teacher assignments",
      "Clean directory cards",
    ],
  },
  {
    icon: Shield,
    title: "School Houses",
    color: "from-fuchsia-500 to-pink-600",
    points: [
      "Points, captains & standings",
      "Admins & teachers assign students",
      "Students browse house rosters",
      "Member card view with details",
    ],
  },
  {
    icon: Trophy,
    title: "Extracurricular Activities",
    color: "from-amber-500 to-orange-600",
    points: [
      "Admin-managed categories",
      "Sports, Dance, Quiz, Music, Art…",
      "Coaches, venues & schedules",
      "Assign student participants",
    ],
  },
  {
    icon: CalendarDays,
    title: "Homework Calendar",
    color: "from-emerald-500 to-teal-600",
    points: [
      "Month calendar at a glance",
      "Click a day → all homework",
      "Class + Section filters",
      "Due-date badges & reminders",
    ],
  },
  {
    icon: BookOpen,
    title: "Syllabus & Classes",
    color: "from-violet-500 to-purple-600",
    points: [
      "Class-level syllabus by type",
      "File attachments per subject",
      "Sections, subjects & rosters",
      "Move students between classes",
    ],
  },
];

function Features() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-bold uppercase tracking-widest text-brand-600">Flagship features</span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Everything a school needs, beautifully connected
        </h2>
        <p className="mt-4 text-lg text-slate-600">
          Each module is designed to feel effortless — from a student's first day to inter-house
          finals.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={(i % 3) * 80}>
            <div className="group h-full rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-soft">
              <span
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${f.color} text-white shadow-lg`}
              >
                <f.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-slate-900">{f.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {f.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- AI Agent */
function AIAgent() {
  const points = [
    "Answers students' questions about homework, timetable, results and fees",
    "Guides users to the right module in seconds",
    "Explains house standings, activities and school notices",
    "Available around the clock, on every page",
  ];
  const chat = [
    { from: "user", text: "When is my next homework due?" },
    { from: "ai", text: "Your Science homework “Chapter 6” is due 5 Jul. Want this week’s calendar?" },
    { from: "user", text: "Which house am I in?" },
    { from: "ai", text: "You’re in Blue House 💙 — currently 2nd with 40 points." },
  ];

  return (
    <section id="ai" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-700">
            <Bot className="h-3.5 w-3.5" /> Built-in AI assistant
          </span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            An <span className="gradient-text">AI Agent</span> that guides everyone
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            EducationCloud ships with a smart assistant that understands your school. Students, teachers
            and admins simply ask — and it points them to the answer, the page, or the next step.
          </p>
          <ul className="mt-7 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-slate-700">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-600">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm font-medium">{p}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative">
            <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-brand-300/40 to-violet-300/30 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
              <div className="flex items-center gap-3 bg-gradient-to-r from-brand-600 to-brand-500 px-5 py-4 text-white">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                  <Bot className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-bold">EducationCloud Assistant</div>
                  <div className="flex items-center gap-1.5 text-xs text-brand-50">
                    <span className="h-2 w-2 rounded-full bg-emerald-300" /> Online
                  </div>
                </div>
                <MessageCircle className="ml-auto h-5 w-5 opacity-90" />
              </div>

              <div className="space-y-3 bg-slate-50 px-5 py-6">
                {chat.map((m, i) => (
                  <div
                    key={i}
                    className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                        m.from === "user"
                          ? "rounded-br-sm bg-brand-600 text-white"
                          : "rounded-bl-sm border border-slate-200 bg-white text-slate-700"
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 border-t border-slate-100 px-4 py-3">
                <div className="flex-1 rounded-xl bg-slate-100 px-4 py-2.5 text-sm text-slate-400">
                  Ask anything about your school…
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-white">
                  <Send className="h-4 w-4" />
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- Spotlight */
function Spotlight() {
  const chips = [
    { icon: Filter, label: "Server-side filtering" },
    { icon: Camera, label: "Photo uploads" },
    { icon: ShieldCheck, label: "Role-based access" },
    { icon: Music, label: "Activity categories" },
    { icon: Star, label: "House points" },
  ];
  return (
    <section className="relative overflow-hidden bg-slate-900 py-24">
      <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-brand-600/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-fuchsia-600/30 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <span className="text-sm font-bold uppercase tracking-widest text-brand-300">
            Built for the details
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Thoughtful workflows, not just screens
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Class and section pickers stay in sync everywhere. Homework opens like a calendar.
            Teachers assign students to houses; students see their teammates. Every list filters,
            every card opens with a smooth animation.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            {chips.map((c) => (
              <span
                key={c.label}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm font-semibold text-slate-200"
              >
                <c.icon className="h-4 w-4 text-brand-300" /> {c.label}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
            <div className="rounded-2xl bg-white p-4 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="font-bold text-slate-800">Blue House · Members</span>
                <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-bold text-brand-600">
                  24
                </span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {["A. Kaur", "R. Singh", "M. Bakshi", "S. Verma", "H. Kaur", "T. Rao"].map((n, i) => (
                  <div key={n} className="rounded-xl border border-slate-100 p-3 text-center">
                    <div
                      className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white bg-gradient-to-br ${
                        ["from-indigo-500 to-violet-500", "from-sky-500 to-blue-600", "from-fuchsia-500 to-pink-600"][i % 3]
                      }`}
                    >
                      {n.split(" ").map((x) => x[0]).join("")}
                    </div>
                    <div className="mt-2 truncate text-xs font-semibold text-slate-700">{n}</div>
                    <div className="text-[10px] text-slate-400">Class {6 + (i % 3)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- Modules */
const MODULES = [
  { icon: Layers, label: "Classes & Sections" },
  { icon: BookOpen, label: "Subjects" },
  { icon: ClipboardCheck, label: "Attendance" },
  { icon: CalendarClock, label: "Timetable" },
  { icon: FileText, label: "Exam Datesheet & Results" },
  { icon: Wallet, label: "Fees, Concessions & Refunds" },
  { icon: BookOpen, label: "Book Catalog / Library" },
  { icon: Bus, label: "Transport Routes" },
  { icon: Building2, label: "Hostel Allocation" },
  { icon: Boxes, label: "Inventory & Assets" },
  { icon: FileText, label: "Admissions / CRM" },
  { icon: Wallet, label: "Payroll & Payslips" },
  { icon: BellRing, label: "Circulars & Notices" },
  { icon: Trophy, label: "Academic Achievements" },
  { icon: CalendarDays, label: "Leave Management" },
  { icon: GraduationCap, label: "LMS & Courses" },
];

function Modules() {
  return (
    <section id="modules" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-bold uppercase tracking-widest text-brand-600">The full suite</span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          One login. Every department covered.
        </h2>
        <p className="mt-4 text-lg text-slate-600">
          Beyond the flagship modules, EducationCloud ships a complete administrative toolkit.
        </p>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {MODULES.map((m, i) => (
          <Reveal key={m.label} delay={(i % 4) * 60}>
            <div className="flex h-full items-center gap-3.5 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-brand-300 hover:bg-brand-50/40">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                <m.icon className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-slate-700">{m.label}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Roles */
const ROLES = [
  {
    icon: ShieldCheck,
    title: "Administrators",
    color: "from-brand-500 to-brand-600",
    desc: "Total control of the organization.",
    items: [
      "Manage students, teachers & classes",
      "Create houses & activity categories",
      "Fees, payroll, admissions & reports",
      "Fine-grained role permissions",
    ],
  },
  {
    icon: UserCog,
    title: "Teachers",
    color: "from-sky-500 to-blue-600",
    desc: "Everything for the classroom.",
    items: [
      "Post homework & syllabus",
      "Mark attendance & review leave",
      "Assign students to school houses",
      "View their class rosters",
    ],
  },
  {
    icon: GraduationCap,
    title: "Students",
    color: "from-fuchsia-500 to-pink-600",
    desc: "A clear window into school life.",
    items: [
      "Homework calendar for their class",
      "Their syllabus & timetable",
      "Browse school houses & members",
      "Results, achievements & notices",
    ],
  },
];

function Roles() {
  return (
    <section id="roles" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-600">
            Made for everyone
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            The right view for every role
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {ROLES.map((r, i) => (
            <Reveal key={r.title} delay={i * 90}>
              <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1.5 hover:shadow-soft">
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${r.color} text-white shadow-lg`}
                >
                  <r.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-slate-900">{r.title}</h3>
                <p className="mt-1 text-sm font-medium text-slate-500">{r.desc}</p>
                <ul className="mt-5 space-y-3">
                  {r.items.map((it) => (
                    <li key={it} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" /> {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- How it works */
const STEPS = [
  {
    icon: UserPlus,
    title: "Onboard your school",
    desc: "We register your organization and create your first admin login in minutes.",
  },
  {
    icon: Settings2,
    title: "Set up classes & staff",
    desc: "Add classes, sections, subjects and teachers — or bulk-import from a spreadsheet.",
  },
  {
    icon: Users,
    title: "Bring in students",
    desc: "Enroll students with photos, guardians and houses. Roll numbers and ID cards included.",
  },
  {
    icon: Rocket,
    title: "Go live for everyone",
    desc: "Teachers post homework, mark attendance and results; students and parents follow along.",
  },
];

function HowItWorks() {
  return (
    <section id="how" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-600">Getting started</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            From sign-up to fully live in four steps
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            No servers to manage, no installs. EducationCloud runs in the cloud and is ready the moment
            your school is set up.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={(i % 4) * 80}>
              <div className="relative h-full rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1.5 hover:shadow-soft">
                <span className="absolute right-5 top-5 text-4xl font-extrabold text-slate-100">
                  {i + 1}
                </span>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-lg">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- Security */
function Security() {
  const points = [
    {
      icon: Database,
      title: "A dedicated database per school",
      desc: "Every organization can run on its own isolated database — your data never shares tables with another school.",
    },
    {
      icon: Lock,
      title: "Role-based access control",
      desc: "Fine-grained permissions decide exactly what admins, teachers and students can see and do.",
    },
    {
      icon: ShieldCheck,
      title: "Hashed credentials",
      desc: "Passwords are salted and hashed — never stored or shown in plain text, anywhere.",
    },
    {
      icon: Server,
      title: "Cloud-hosted & always on",
      desc: "Runs on managed cloud infrastructure with automatic HTTPS and no maintenance for your school.",
    },
  ];
  return (
    <section id="security" className="relative overflow-hidden bg-slate-900 py-24">
      <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-brand-600/30 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 bottom-0 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-200">
            <ShieldCheck className="h-3.5 w-3.5" /> Security & isolation
          </span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Your school's data, kept to itself
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            EducationCloud is built multi-tenant from the ground up, with true database-per-school
            isolation for organizations that need it.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 90}>
              <div className="flex h-full gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:border-white/20">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-500/20 text-brand-200">
                  <p.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-white">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{p.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- Pricing */
const PLANS = [
  {
    name: "Trial",
    price: "Free",
    cadence: "30 days",
    highlight: false,
    features: ["Up to 50 students", "Up to 20 teachers", "All core modules", "Email support"],
  },
  {
    name: "Basic",
    price: "₹5,000",
    cadence: "per year",
    highlight: false,
    features: ["Up to 300 students", "Up to 50 teachers", "All modules", "AI assistant"],
  },
  {
    name: "Standard",
    price: "₹12,000",
    cadence: "per year",
    highlight: true,
    features: ["Up to 800 students", "Up to 100 teachers", "Priority support", "Transport & hostel"],
  },
  {
    name: "Premium",
    price: "₹25,000",
    cadence: "per year",
    highlight: false,
    features: ["Unlimited students", "Unlimited teachers", "Dedicated database", "Premium support"],
  },
];

function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-bold uppercase tracking-widest text-brand-600">Simple pricing</span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          One plan per school. Grow whenever you need.
        </h2>
        <p className="mt-4 text-lg text-slate-600">
          Start free, then pick the tier that fits your size. Upgrade, renew or change plans anytime
          from the admin portal.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((p, i) => (
          <Reveal key={p.name} delay={(i % 4) * 70}>
            <div
              className={`relative flex h-full flex-col rounded-2xl border p-7 transition hover:-translate-y-1.5 ${
                p.highlight
                  ? "border-brand-400 bg-white shadow-soft ring-2 ring-brand-200"
                  : "border-slate-200 bg-white hover:shadow-soft"
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-500 to-brand-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow">
                  Most popular
                </span>
              )}
              <div className="text-sm font-bold uppercase tracking-wide text-slate-500">{p.name}</div>
              <div className="mt-3 flex items-baseline gap-1.5">
                <span className="text-3xl font-extrabold text-slate-900">{p.price}</span>
                <span className="text-sm font-semibold text-slate-400">/ {p.cadence}</span>
              </div>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" /> {f}
                  </li>
                ))}
              </ul>
              <a
                href={PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-7 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
                  p.highlight
                    ? "bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-soft hover:opacity-90"
                    : "border border-slate-300 text-slate-700 hover:border-brand-400 hover:text-brand-600"
                }`}
              >
                Get started
              </a>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-8 text-center">
        <p className="inline-flex items-center gap-2 text-sm font-medium text-slate-500">
          <Zap className="h-4 w-4 text-brand-500" /> Not sure which fits? Start on the free trial and
          upgrade later.
        </p>
      </Reveal>
    </section>
  );
}

/* --------------------------------------------------------------- FAQ */
const FAQS = [
  {
    q: "Do we need to install anything?",
    a: "No. EducationCloud is fully cloud-hosted. Everyone signs in from a browser on any device — no servers, downloads or IT setup on your side.",
  },
  {
    q: "Can each school keep its data separate?",
    a: "Yes. EducationCloud is multi-tenant, and organizations can run on a dedicated database so their data is fully isolated from every other school.",
  },
  {
    q: "What can students and teachers see?",
    a: "Access is role-based. Admins manage the whole school, teachers get classroom tools for their classes, and students see their own homework, results, timetable and notices.",
  },
  {
    q: "Can we change our plan later?",
    a: "Anytime. Admins can renew or switch between Trial, Basic, Standard and Premium right from the portal, and limits update instantly.",
  },
  {
    q: "How do we get started?",
    a: "Reach out on WhatsApp and we'll register your school and create your first admin login. You can be live the same day.",
  },
];

function FAQ() {
  return (
    <section id="faq" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <Reveal className="text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-600">Questions</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Frequently asked
          </h2>
        </Reveal>

        <div className="mt-12 space-y-4">
          {FAQS.map((f, i) => (
            <Reveal key={f.q} delay={(i % 5) * 60}>
              <details className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-brand-300 open:border-brand-300 open:shadow-soft">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                  <span className="flex items-center gap-3 text-base font-bold text-slate-900">
                    <HelpCircle className="h-5 w-5 shrink-0 text-brand-500" /> {f.q}
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition group-open:rotate-45 group-open:bg-brand-100 group-open:text-brand-600">
                    +
                  </span>
                </summary>
                <p className="mt-3 pl-8 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- CTA */
function CTA() {
  return (
    <section id="cta" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-500 to-violet-600 px-8 py-16 text-center shadow-2xl sm:px-16">
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-20" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Bring your whole school online with EducationCloud
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-brand-50">
              One portal for admins, teachers and students — set up in minutes, ready for your whole
              organization.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-brand-700 shadow-lg transition hover:bg-brand-50"
              >
                Launch the portal <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4" /> Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------ Footer */
function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row lg:px-8">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 text-white">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="text-lg font-extrabold text-slate-900">
            Education<span className="text-brand-600">Cloud</span>
          </span>
        </div>
        <p className="text-sm text-slate-500">
          The Education Portal · Students, staff & everything in between.
        </p>
        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} EducationCloud. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default function Page() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <AIAgent />
      <Spotlight />
      <Modules />
      <Security />
      <Roles />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
