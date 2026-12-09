import React, { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  MessageCircle,
  MapPin,
  CheckCircle2,
  Star,
  Users,
  Code2,
  Rocket,
  Clock,
  BadgeCheck,
  ChevronRight,
  GraduationCap,
  Database,
  Server,
  Github,
  Sparkles,
  ShieldCheck,
  X,
} from "lucide-react";

/**
 * MERN Academy — /demo ad landing page.
 * Standalone route: mount at <Route path="/demo" element={<DemoLanding />} /> OUTSIDE
 * the main site's layout route so it does not inherit the global header/footer/nav.
 */

const PHONE_DISPLAY = "8770800807";
const PHONE_TEL = "tel:+918770800807";
const WHATSAPP_NUMBER = "918770800807";

const DEFAULT_WA_TEXT =
  "Hi Yashaswi, I want to book a free demo class at MERN Academy Kohka.";
const WHATSAPP_DEFAULT_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  DEFAULT_WA_TEXT
)}`;

function buildWhatsAppLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function pushDataLayer(payload) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

function trackCall(location) {
  pushDataLayer({ event: "click_to_call", location });
}

function trackWhatsApp(location) {
  pushDataLayer({ event: "click_to_whatsapp", location });
}

function scrollToForm() {
  document.getElementById("demo-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

const COURSE_OPTIONS = [
  "Full-Stack Web Development with AI (MERN)",
  "Data Structures & Algorithms (DSA in C++ / Java)",
  "System Design & Backend Engineering",
  "Basic Computer & Programming Foundation",
];

const MOBILE_PATTERN = /^[6-9]\d{9}$/;

/* ------------------------------------------------------------------ */
/* Header                                                             */
/* ------------------------------------------------------------------ */

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-[#0B0B0B]/90 backdrop-blur-md border-b border-[#27272A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 select-none">
          <span className="text-[#E50914] font-mono font-bold text-lg drop-shadow-[0_0_8px_rgba(229,9,20,0.65)]">
            {"</>"}
          </span>
          <span className="text-white font-extrabold tracking-tight text-base sm:text-lg">
            MERN ACADEMY
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={PHONE_TEL}
            onClick={() => trackCall("header")}
            className="flex items-center gap-1.5 rounded-lg bg-[#E50914] text-white text-xs sm:text-sm font-semibold px-3 sm:px-4 py-2 hover:bg-[#c40812] transition-colors"
          >
            <Phone size={15} className="shrink-0" />
            <span className="hidden sm:inline">Call:</span> {PHONE_DISPLAY}
          </a>
          <a
            href={WHATSAPP_DEFAULT_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsApp("header")}
            className="flex items-center gap-1.5 rounded-lg bg-[#25D366] text-[#0B0B0B] text-xs sm:text-sm font-semibold px-3 sm:px-4 py-2 hover:bg-[#1ebe5a] transition-colors"
          >
            <MessageCircle size={15} className="shrink-0" />
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Hero + Lead Form                                                    */
/* ------------------------------------------------------------------ */

function LeadForm() {
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [course, setCourse] = useState("");
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      const nextErrors = {};
      if (!fullName.trim()) nextErrors.fullName = "Please enter your name.";
      if (!MOBILE_PATTERN.test(mobile.trim()))
        nextErrors.mobile = "Enter a valid 10-digit mobile number.";
      if (!course) nextErrors.course = "Please select a course.";

      if (Object.keys(nextErrors).length > 0) {
        setErrors(nextErrors);
        return;
      }

      setErrors({});
      pushDataLayer({ event: "lead_form_submit", course });
      setSubmitted(true);
    },
    [fullName, mobile, course]
  );

  const confirmationMessage = `Hi Yashaswi, I just booked a free demo class.\nName: ${fullName}\nMobile: ${mobile}\nCourse: ${course}`;

  if (submitted) {
    return (
      <div
        id="demo-form"
        className="rounded-2xl bg-[#161618] border border-[#27272A] shadow-[0_0_40px_-10px_rgba(229,9,20,0.35)] p-6 sm:p-8 text-center"
      >
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366]/15">
          <CheckCircle2 size={30} className="text-[#25D366]" />
        </div>
        <h3 className="text-white text-xl font-bold mb-2">Seat Reserved!</h3>
        <p className="text-[#A1A1AA] text-sm mb-6">
          Thanks {fullName || "there"} — we've noted your interest in{" "}
          <span className="text-white font-medium">{course}</span>. Tap below to
          confirm instantly on WhatsApp and get your demo class slot.
        </p>
        <a
          href={buildWhatsAppLink(confirmationMessage)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsApp("form-success")}
          className="flex items-center justify-center gap-2 w-full rounded-xl bg-[#25D366] text-[#0B0B0B] font-bold py-3.5 hover:bg-[#1ebe5a] transition-colors"
        >
          <MessageCircle size={18} />
          Send Details on WhatsApp Now
        </a>
      </div>
    );
  }

  return (
    <div
      id="demo-form"
      className="rounded-2xl bg-[#161618] border border-[#27272A] shadow-[0_0_40px_-10px_rgba(229,9,20,0.35)] p-6 sm:p-8"
    >
      <h3 className="text-white text-xl font-bold mb-1">Reserve Your Free Demo Seat</h3>
      <p className="text-[#A1A1AA] text-sm mb-5">Only takes 10 seconds. No spam, ever.</p>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="fullName" className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
            Full Name
          </label>
          <input
            id="fullName"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Rahul Verma"
            className="w-full rounded-lg bg-[#0B0B0B] border border-[#27272A] text-white placeholder-[#52525B] px-3.5 py-2.5 text-sm outline-none focus:border-[#E50914] transition-colors"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-[#E50914]">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="mobile" className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
            Mobile Number (WhatsApp)
          </label>
          <input
            id="mobile"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            value={mobile}
            onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
            placeholder="98XXXXXXXX"
            className="w-full rounded-lg bg-[#0B0B0B] border border-[#27272A] text-white placeholder-[#52525B] px-3.5 py-2.5 text-sm outline-none focus:border-[#E50914] transition-colors"
          />
          {errors.mobile && <p className="mt-1 text-xs text-[#E50914]">{errors.mobile}</p>}
        </div>

        <div>
          <label htmlFor="course" className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
            Course Interested In
          </label>
          <select
            id="course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            className="w-full rounded-lg bg-[#0B0B0B] border border-[#27272A] text-white px-3.5 py-2.5 text-sm outline-none focus:border-[#E50914] transition-colors"
          >
            <option value="" disabled>
              Select a course
            </option>
            {COURSE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.course && <p className="mt-1 text-xs text-[#E50914]">{errors.course}</p>}
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-[#E50914] text-white font-bold tracking-wide py-3.5 hover:bg-[#c40812] transition-colors"
        >
          CLAIM FREE DEMO SEAT
        </button>

        <p className="text-center text-[10px] text-[#52525B]">
          By submitting, you agree to be contacted via call/WhatsApp.
        </p>
      </form>
    </div>
  );
}

function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-12">
      <div className="grid lg:grid-cols-[60%_40%] gap-10 items-start">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E50914]/40 bg-[#E50914]/10 px-3.5 py-1.5 text-xs font-medium text-[#ff4d55] mb-5">
            📍 Offline &amp; Live Practical Coding Classes in Kohka, Bhilai
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight">
            Learn Full-Stack Web Dev (MERN + AI) &amp; DSA —{" "}
            <span className="text-[#E50914]">Build Real Projects</span>, Not Just
            Certificates.
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#A1A1AA] max-w-xl">
            Practical Industry Training starting at just{" "}
            <span className="text-white font-semibold">₹2,000/Month</span>. Small
            Batches (Max 10 Students), 1-on-1 Doubt Support &amp; Real Production
            Deployment.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <button
              onClick={scrollToForm}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#E50914] text-white font-bold px-6 py-3.5 hover:bg-[#c40812] transition-colors"
            >
              Book Free Demo Class
              <ChevronRight size={18} />
            </button>
            <a
              href={WHATSAPP_DEFAULT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsApp("hero")}
              className="flex items-center justify-center gap-2 rounded-xl border border-[#27272A] bg-[#161618] text-white font-semibold px-6 py-3.5 hover:border-[#25D366] transition-colors"
            >
              <MessageCircle size={18} className="text-[#25D366]" />
              Chat on WhatsApp (+91 {PHONE_DISPLAY})
            </a>
          </div>
        </div>

        <LeadForm />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Trust Strip                                                        */
/* ------------------------------------------------------------------ */

const TRUST_ITEMS = [
  { icon: BadgeCheck, title: "₹2,000 / Month", subtitle: "Affordable Fee Structure" },
  { icon: Users, title: "Max 10 Students", subtitle: "Personalized Attention" },
  { icon: Rocket, title: "100% Practical", subtitle: "Production Deployments" },
  { icon: MapPin, title: "Arya Nagar, Kohka", subtitle: "Convenient Bhilai Location" },
];

function TrustStrip() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {TRUST_ITEMS.map(({ icon: Icon, title, subtitle }) => (
          <div
            key={title}
            className="rounded-xl border border-[#27272A] bg-[#161618] px-4 py-5 text-center"
          >
            <Icon size={22} className="mx-auto mb-2 text-[#E50914]" />
            <p className="text-white font-bold text-sm sm:text-base">{title}</p>
            <p className="text-[#A1A1AA] text-xs mt-0.5">{subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Course Cards                                                       */
/* ------------------------------------------------------------------ */

const COURSES = [
  {
    icon: Code2,
    title: "Full-Stack MERN + AI Engineering",
    duration: "6 Months",
    badges: ["React", "Node.js", "Express", "MongoDB", "Next.js", "OpenAI API"],
    outcomes: [
      "Ship production full-stack apps end-to-end",
      "Integrate AI/LLM APIs into real products",
      "Deploy on AWS/VPS with CI basics",
    ],
  },
  {
    icon: GraduationCap,
    title: "DSA & Coding Interview Bootcamp",
    duration: "4 Months",
    badges: ["Arrays", "Trees", "Graphs", "DP", "LeetCode 150+"],
    outcomes: [
      "Crack product-based company interviews",
      "Master pattern-based problem solving",
      "Mock interviews with real feedback",
    ],
  },
  {
    icon: Server,
    title: "Backend & Cloud Infrastructure",
    duration: "4 Months",
    badges: ["Node.js Microservices", "Docker", "Redis", "PostgreSQL", "AWS"],
    outcomes: [
      "Design scalable backend architectures",
      "Containerize and deploy with Docker",
      "Work with caching and relational DBs",
    ],
  },
  {
    icon: Database,
    title: "Web Dev Foundation",
    duration: "2 Months",
    badges: ["HTML5", "CSS3", "JavaScript ES6+", "Git", "GitHub"],
    outcomes: [
      "Build a strong programming foundation",
      "Get comfortable with Git/GitHub workflows",
      "Ready to jump into full-stack training",
    ],
  },
];

function CourseCard({ icon: Icon, title, duration, badges, outcomes }) {
  const message = `Hi Yashaswi, I'd like more details about the "${title}" course at MERN Academy Kohka.`;
  return (
    <div className="rounded-xl border border-[#27272A] bg-[#161618] p-5 sm:p-6 flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E50914]/10 text-[#E50914]">
            <Icon size={20} />
          </span>
          <h3 className="text-white font-bold text-sm sm:text-base leading-snug">
            {title}
          </h3>
        </div>
        <span className="flex items-center gap-1 whitespace-nowrap text-[11px] text-[#A1A1AA] border border-[#27272A] rounded-full px-2.5 py-1">
          <Clock size={11} />
          {duration}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 mt-4">
        {badges.map((b) => (
          <span
            key={b}
            className="text-[11px] text-[#A1A1AA] bg-[#0B0B0B] border border-[#27272A] rounded-md px-2 py-1"
          >
            {b}
          </span>
        ))}
      </div>

      <ul className="mt-4 space-y-1.5 flex-1">
        {outcomes.map((o) => (
          <li key={o} className="flex items-start gap-2 text-xs text-[#A1A1AA]">
            <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#25D366]" />
            {o}
          </li>
        ))}
      </ul>

      <a
        href={buildWhatsAppLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsApp(`course-card:${title}`)}
        className="mt-5 flex items-center justify-center gap-2 rounded-lg border border-[#25D366]/40 text-[#25D366] text-xs font-semibold px-4 py-2.5 hover:bg-[#25D366]/10 transition-colors"
      >
        <MessageCircle size={14} />
        Inquire for This Course via WhatsApp
      </a>
    </div>
  );
}

function CoursesGrid() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-6 text-center">
        Our Programs
      </h2>
      <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
        {COURSES.map((c) => (
          <CourseCard key={c.title} {...c} />
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Projects Grid                                                      */
/* ------------------------------------------------------------------ */

const PROJECTS = [
  {
    icon: Sparkles,
    title: "AI Document Extraction Pipeline",
    desc: "OCR + LLM Parsing Engine that reads scanned documents and extracts structured data automatically.",
  },
  {
    icon: ShieldCheck,
    title: "Multi-Tenant Enterprise SaaS App",
    desc: "Role-based access control with Stripe/Razorpay billing integration for subscription businesses.",
  },
  {
    icon: Github,
    title: "High-Throughput E-Commerce API",
    desc: "Redis caching, MongoDB indexing, and Docker deployment built for real-world traffic loads.",
  },
];

function ProjectsGrid() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2 text-center">
        What You Will Actually Build
      </h2>
      <p className="text-[#A1A1AA] text-sm text-center mb-6">
        Real, deployable software — not toy to-do lists.
      </p>
      <div className="grid sm:grid-cols-3 gap-4 sm:gap-5">
        {PROJECTS.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="rounded-xl border border-[#27272A] bg-[#161618] p-5 sm:p-6"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E50914]/10 text-[#E50914] mb-3">
              <Icon size={20} />
            </span>
            <h3 className="text-white font-bold text-sm sm:text-base mb-1.5">{title}</h3>
            <p className="text-[#A1A1AA] text-xs leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Comparison Table                                                   */
/* ------------------------------------------------------------------ */

const COMPARISON_ROWS = [
  {
    feature: "Batch Size",
    us: "Max 10 Students (Guaranteed)",
    them: "40-60 Students per batch",
  },
  {
    feature: "Curriculum",
    us: "MERN, Next.js, Docker, AI Tooling",
    them: "Outdated PHP / Java Basics",
  },
  {
    feature: "Code Review",
    us: "Daily 1-on-1 GitHub PR Reviews",
    them: "No personal code inspection",
  },
  {
    feature: "Deployment",
    us: "Live AWS / Vercel VPS Deployment",
    them: "Localhost project only",
  },
  {
    feature: "Fee Model",
    us: "Flexible ₹2,000/Month Installments",
    them: "Lump-sum upfront fees",
  },
];

function ComparisonTable() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-6 text-center">
        Why MERN Academy Stands Out in Bhilai
      </h2>
      <div className="overflow-x-auto rounded-xl border border-[#27272A]">
        <table className="w-full text-sm min-w-[560px]">
          <thead>
            <tr className="bg-[#161618] text-left">
              <th className="px-4 py-3 text-[#A1A1AA] font-semibold">Feature</th>
              <th className="px-4 py-3 text-[#E50914] font-semibold">
                MERN Academy (Bhilai)
              </th>
              <th className="px-4 py-3 text-[#A1A1AA] font-semibold">
                Traditional Bhilai Institutes
              </th>
            </tr>
          </thead>
          <tbody>
            {COMPARISON_ROWS.map((row, i) => (
              <tr
                key={row.feature}
                className={i % 2 === 0 ? "bg-[#0B0B0B]" : "bg-[#101012]"}
              >
                <td className="px-4 py-3 text-white font-medium whitespace-nowrap">
                  {row.feature}
                </td>
                <td className="px-4 py-3 text-white">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-[#25D366] shrink-0" />
                    {row.us}
                  </span>
                </td>
                <td className="px-4 py-3 text-[#A1A1AA]">
                  <span className="inline-flex items-center gap-1.5">
                    <X size={14} className="text-[#52525B] shrink-0" />
                    {row.them}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Reviews & Mentor                                                   */
/* ------------------------------------------------------------------ */

const REVIEWS = [
  {
    name: "Ankit Sharma",
    college: "SSTC, Bhilai",
    text:
      "Best decision for my career. The daily code reviews actually taught me how real teams write code, not just theory.",
  },
  {
    name: "Priya Nair",
    college: "Rungta College of Engineering",
    text:
      "Small batch meant Yashaswi sir actually knew where I was stuck. Deployed my first live project in month 3.",
  },
  {
    name: "Saurabh Tiwari",
    college: "BIT Durg",
    text:
      "Cracked my first dev interview after the DSA bootcamp here. The pattern-based approach made a huge difference.",
  },
];

function ReviewsAndMentor() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-6 text-center">
        Trusted by Students Across Bhilai &amp; Durg
      </h2>

      <div className="grid lg:grid-cols-[1fr_1fr] gap-5">
        <div className="grid sm:grid-cols-1 gap-4">
          {REVIEWS.map((r) => (
            <div
              key={r.name}
              className="rounded-xl border border-[#27272A] bg-[#161618] p-5"
            >
              <div className="flex items-center gap-1 mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={13} className="fill-[#E50914] text-[#E50914]" />
                ))}
              </div>
              <p className="text-sm text-[#A1A1AA] leading-relaxed mb-3">
                &ldquo;{r.text}&rdquo;
              </p>
              <p className="text-white text-sm font-semibold">{r.name}</p>
              <p className="text-[#52525B] text-xs">{r.college}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-[#27272A] bg-[#161618] p-6 flex flex-col items-center text-center lg:self-start">
          <div className="h-24 w-24 rounded-full bg-[#0B0B0B] border border-[#27272A] flex items-center justify-center mb-4">
            <Users size={36} className="text-[#52525B]" />
          </div>
          <h3 className="text-white font-bold text-lg">Yashaswi Sahu</h3>
          <p className="text-[#E50914] text-xs font-semibold mb-3">
            Founder &amp; Lead Mentor
          </p>
          <p className="text-[#A1A1AA] text-sm leading-relaxed">
            "I built MERN Academy because Bhilai's students deserve industry-grade
            software engineering training — not recycled theory slides. Every
            student here ships real, deployed projects, reviewed line-by-line,
            the way actual engineering teams work."
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Urgency + Location + Footer                                        */
/* ------------------------------------------------------------------ */

function UrgencyLocationFooter() {
  return (
    <section>
      <div className="bg-[#E50914] text-white text-center text-sm sm:text-base font-semibold py-3 px-4">
        🔥 Next Batch Starts Monday — Only 4 Seats Remaining for Kohka Center.
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid md:grid-cols-2 gap-5 items-start">
          <div className="rounded-xl border border-[#27272A] bg-[#161618] p-6">
            <h3 className="text-white font-bold text-lg mb-3 flex items-center gap-2">
              <MapPin size={18} className="text-[#E50914]" />
              Visit Our Kohka Center
            </h3>
            <p className="text-[#A1A1AA] text-sm leading-relaxed mb-4">
              MERN Academy
              <br />
              Arya Nagar, Kohka
              <br />
              Bhilai, Chhattisgarh — 490023
            </p>
            <a
              href={PHONE_TEL}
              onClick={() => trackCall("location-footer")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#E50914]"
            >
              <Phone size={15} />
              Call: {PHONE_DISPLAY}
            </a>
          </div>

          <div className="rounded-xl border border-[#27272A] overflow-hidden h-56 md:h-full min-h-[224px] bg-[#161618] flex items-center justify-center">
            <iframe
              title="MERN Academy Location - Arya Nagar, Kohka, Bhilai"
              src="https://maps.google.com/maps?q=Arya%20Nagar%2C%20Kohka%2C%20Bhilai%2C%20Chhattisgarh%20490023&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

      <footer className="border-t border-[#27272A] py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#52525B]">
          <p>&copy; {new Date().getFullYear()} MERN Academy, Kohka, Bhilai. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="hover:text-[#A1A1AA]">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#A1A1AA]">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile Sticky Bottom Bar                                           */
/* ------------------------------------------------------------------ */

function MobileStickyBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 grid grid-cols-2 border-t border-[#27272A]">
      <a
        href={PHONE_TEL}
        onClick={() => trackCall("sticky")}
        className="flex items-center justify-center gap-2 bg-[#8c0a0f] text-white font-bold text-sm py-3.5"
      >
        📞 Call Now
      </a>
      <a
        href={WHATSAPP_DEFAULT_LINK}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsApp("sticky")}
        className="flex items-center justify-center gap-2 bg-[#25D366] text-[#0B0B0B] font-bold text-sm py-3.5"
      >
        💬 WhatsApp
      </a>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function DemoLanding() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white font-sans pb-16 md:pb-0">
      <Header />
      <Hero />
      <TrustStrip />
      <CoursesGrid />
      <ProjectsGrid />
      <ComparisonTable />
      <ReviewsAndMentor />
      <UrgencyLocationFooter />
      <MobileStickyBar />
    </div>
  );
}
