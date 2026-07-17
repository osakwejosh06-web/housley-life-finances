import React, { useEffect, useMemo, useState } from "react";
import { Link, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe2,
  HeartHandshake,
  Home,
  Mail,
  MapPin,
  Menu,
  Phone,
  PiggyBank,
  ShieldCheck,
  X,
} from "lucide-react";

import logo from "./assets/Logo.png";
import williamPhoto from "./assets/william-housley.jpg";
import carrierLogosImg from "./assets/carrier-logos.png";
import lifeInsuranceImg from "./assets/services/life-insurance.jpg";
import finalExpenseImg from "./assets/services/final-expense.jpg";
import mortgageImg from "./assets/services/mortgage-protection.jpg";
import childrensImg from "./assets/services/childrens-whole-life.jpg";
import taxFreeImg from "./assets/services/tax-free-retirement.jpg";
import secureRetirementImg from "./assets/services/secure-retirement.jpg";
import infiniteBankingImg from "./assets/services/infinite-banking.jpg";

const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "";

const serviceData = [
  {
    slug: "life-insurance",
    title: "Life Insurance",
    icon: HeartHandshake,
    image: lifeInsuranceImg,
    summary: "Protect your family with coverage designed around income, debts, future goals, and long-term stability.",
    description:
      "Life insurance can help replace income, pay a mortgage, cover final expenses, support education costs, and leave a lasting legacy.",
    highlights: ["Term and permanent options", "Income replacement", "Mortgage and debt protection", "Family legacy planning"],
  },
  {
    slug: "final-expense",
    title: "Final Expense",
    icon: ShieldCheck,
    image: finalExpenseImg,
    summary: "Coverage designed to help with funeral, burial, medical, and other end-of-life expenses.",
    description:
      "Final expense policies are typically smaller whole life policies with simple applications and coverage intended to reduce financial pressure on loved ones.",
    highlights: ["No medical exam on many plans", "Level premiums", "Coverage up to carrier limits", "Funds for final expenses"],
  },
  {
    slug: "mortgage-protection",
    title: "Mortgage Protection",
    icon: Home,
    image: mortgageImg,
    summary: "Help your family keep the home if illness, disability, or death affects household income.",
    description:
      "Mortgage protection coverage can help pay the mortgage or provide funds that give your family more financial options during a difficult time.",
    highlights: ["Home loan protection", "Income protection options", "Flexible coverage amounts", "Family security"],
  },
  {
    slug: "childrens-whole-life",
    title: "Children's Whole Life",
    icon: HeartHandshake,
    image: childrensImg,
    summary: "Permanent life insurance for children, with future insurability and long-term protection.",
    description:
      "Parents or grandparents can purchase permanent coverage for a child. Policies may build cash value and can include future purchase options, subject to policy terms.",
    highlights: ["Issue ages from 14 days after birth to 17 years old", "$5,000–$50,000 face amounts", "No medical exam", "Future purchase options"],
  },
  {
    slug: "tax-free-retirement",
    title: "Tax-Free Retirement",
    icon: PiggyBank,
    image: taxFreeImg,
    summary: "Use properly structured permanent life insurance to supplement long-term retirement planning.",
    description:
      "Certain permanent life insurance strategies may provide cash-value growth, access to policy loans, and tax-advantaged retirement income when designed appropriately.",
    highlights: ["Long-term cash value", "Retirement income planning", "Tax-advantaged access", "Death-benefit protection"],
  },
  {
    slug: "secure-retirement",
    title: "Secure Retirement",
    icon: BadgeCheck,
    image: secureRetirementImg,
    summary: "Build a retirement strategy designed for stability, income, and protection from market uncertainty.",
    description:
      "Retirement planning can include annuities and insurance strategies that help create predictable income and protect against outliving your savings.",
    highlights: ["Income planning", "Principal protection options", "Legacy planning", "Flexible retirement strategies"],
  },
  {
    slug: "infinite-banking",
    title: "Infinite Banking",
    icon: CalendarDays,
    image: infiniteBankingImg,
    summary: "Build cash value and create greater financial flexibility through permanent life insurance.",
    description:
      "The Infinite Banking concept uses specially designed permanent life insurance to build accessible cash value that may support business, real estate, debt payoff, and legacy goals.",
    highlights: ["Cash-value accumulation", "Policy loan access", "Long-term financial control", "Generational wealth planning"],
  },
];

const benefits = [
  ["Wide Product Range", "Compare multiple protection and retirement options in one place."],
  ["Clear Guidance", "Get straightforward explanations without pressure or unnecessary complexity."],
  ["Personalized Planning", "Recommendations are built around your family, budget, and priorities."],
  ["Multiple Carriers", "Explore solutions from established insurance companies."],
  ["Ongoing Support", "Receive help from the first conversation through the application process."],
];

function scrollToSection(id, navigate, location) {
  if (location.pathname !== "/") {
    navigate(`/#${id}`);
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function HashScroller() {
  const location = useLocation();
  useEffect(() => {
    const id = location.hash.replace("#", "");
    if (!id) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
    return () => window.clearTimeout(timer);
  }, [location]);
  return null;
}

function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const go = (id) => {
    setOpen(false);
    setServicesOpen(false);
    scrollToSection(id, navigate, location);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#05070d]/95 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[84px]">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="relative h-14 w-[210px] shrink-0 overflow-hidden sm:w-[250px]"
          aria-label="Housley Life & Finances home"
        >
          <img
            src={logo}
            alt="Housley Life & Finances"
            className="absolute left-1/2 top-1/2 w-[360px] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain sm:w-[430px]"
          />
        </Link>

        <nav className="hidden items-center gap-1 text-sm font-bold lg:flex">
          <button onClick={() => go("home")} className="rounded-full px-4 py-2 hover:bg-white/10">HOME</button>
          <div className="group relative">
            <button className="flex items-center gap-1 rounded-full px-4 py-2 hover:bg-white/10">INSURANCE SERVICES <ChevronDown size={16} /></button>
            <div className="invisible absolute left-0 top-full w-72 translate-y-2 rounded-2xl border border-white/10 bg-[#080b12] p-2 opacity-0 shadow-2xl transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              {serviceData.map((service) => (
                <Link key={service.slug} to={`/${service.slug}`} className="block rounded-xl px-4 py-3 text-sm hover:bg-white/10">
                  {service.title}
                </Link>
              ))}
            </div>
          </div>
          <button onClick={() => go("about")} className="rounded-full px-4 py-2 hover:bg-white/10">ABOUT</button>
          <button onClick={() => go("booking")} className="rounded-full px-4 py-2 hover:bg-white/10">BOOKING</button>
          <button onClick={() => go("contact")} className="rounded-full px-4 py-2 hover:bg-white/10">CONTACT</button>
        </nav>

        <div className="flex items-center gap-2">
          <a href="tel:8594794120" className="hidden rounded-full bg-white px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-blue-100 xl:inline-flex">
            859-479-4120
          </a>
          <button onClick={() => setOpen((value) => !value)} aria-label="Toggle menu" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 lg:hidden">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#070a11] px-4 pb-5 pt-3 lg:hidden">
          <div className="mx-auto grid max-w-6xl gap-1">
            <button onClick={() => go("home")} className="rounded-xl px-4 py-3 text-left font-bold hover:bg-white/10">HOME</button>
            <button onClick={() => setServicesOpen((value) => !value)} className="flex items-center justify-between rounded-xl px-4 py-3 text-left font-bold hover:bg-white/10">
              INSURANCE SERVICES <ChevronDown size={18} className={servicesOpen ? "rotate-180" : ""} />
            </button>
            {servicesOpen && (
              <div className="ml-3 grid gap-1 border-l border-white/10 pl-3">
                {serviceData.map((service) => (
                  <Link key={service.slug} to={`/${service.slug}`} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-sm text-slate-200 hover:bg-white/10">
                    {service.title}
                  </Link>
                ))}
              </div>
            )}
            <button onClick={() => go("about")} className="rounded-xl px-4 py-3 text-left font-bold hover:bg-white/10">ABOUT</button>
            <button onClick={() => go("booking")} className="rounded-xl px-4 py-3 text-left font-bold hover:bg-white/10">BOOKING</button>
            <button onClick={() => go("contact")} className="rounded-xl px-4 py-3 text-left font-bold hover:bg-white/10">CONTACT</button>
            <a href="tel:8594794120" className="mt-2 rounded-xl bg-white px-4 py-3 text-center font-black text-slate-950">CALL 859-479-4120</a>
          </div>
        </div>
      )}
    </header>
  );
}

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <HashScroller />
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}

function HomePage() {
  return (
    <Layout>
      <section id="home" className="relative overflow-hidden bg-[#050816] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(59,130,246,.28),transparent_35%),radial-gradient(circle_at_10%_80%,rgba(30,64,175,.20),transparent_30%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-18 lg:grid-cols-2 lg:py-20">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <p className="inline-flex rounded-full border border-blue-300/25 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-200">
              State Licensed & Regulated Insurance Producer
            </p>
            <h1 className="mt-5 max-w-2xl text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Protect your family. Build your future.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              Clear guidance for life insurance, final expense, mortgage protection, retirement strategies, and annuity solutions.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#booking" className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 font-bold shadow-lg shadow-blue-600/25 hover:bg-blue-500">
                Let’s Talk <ArrowRight size={18} />
              </a>
              <a href="#services" className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3.5 font-bold hover:bg-white/10">View Services</a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.55, delay: 0.1 }} className="mx-auto w-full max-w-[520px]">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-4 shadow-2xl">
              <div className="rounded-[1.6rem] bg-gradient-to-br from-slate-800 via-blue-950 to-slate-950 p-6 sm:p-8">
                <img src={williamPhoto} alt="William Housley" className="mx-auto aspect-square w-48 rounded-full border-4 border-blue-400 object-cover object-top shadow-xl sm:w-56" />
                <p className="mt-6 text-center text-xs font-bold uppercase tracking-[0.3em] text-blue-200">William Housley</p>
                <h2 className="mt-2 text-center text-2xl font-black sm:text-3xl">Life Insurance & Annuity Professional</h2>
                <p className="mx-auto mt-4 max-w-md text-center text-sm leading-6 text-slate-300 sm:text-base">
                  “It’s not about how much life insurance you need. It’s about how much your family needs when you’re not here.”
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <Eyebrow>Empowering Your Financial Future</Eyebrow>
            <SectionTitle>Tailored insurance and retirement guidance.</SectionTitle>
            <div className="mt-5 space-y-4 text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
              <p>William Housley helps families make confident protection decisions without confusion, pressure, or guesswork.</p>
              <p>Whether you need life insurance, final expense coverage, mortgage protection, retirement planning, or annuity guidance, you receive clear explanations and personalized options.</p>
            </div>
          </div>
          <div className="rounded-3xl bg-slate-100 p-6 sm:p-8">
            <h3 className="text-2xl font-black">Life Insurance & Retirement Planning</h3>
            <div className="mt-6 space-y-5">
              <Info icon={BadgeCheck} label="National Producer Number" value="20254672" />
              <Info icon={Phone} label="Contact Number" value="859-479-4120" />
              <Info icon={Mail} label="Email" value="williamhousley101@gmail.com" />
              <Info icon={MapPin} label="Company" value="Housley Life & Finances" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-100 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <Eyebrow>Why Work With William</Eyebrow>
            <SectionTitle>Personal service with practical options.</SectionTitle>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {benefits.map(([title, text]) => (
              <div key={title} className="rounded-2xl bg-white p-5 shadow-sm">
                <CheckCircle2 className="text-blue-700" />
                <h3 className="mt-4 text-lg font-black">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-24 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <Eyebrow>Our Expertise</Eyebrow>
            <SectionTitle centered>Coverage and planning solutions for every stage of life.</SectionTitle>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {serviceData.map((service) => (
              <article key={service.slug} className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <img src={service.image} alt={service.title} className="h-52 w-full object-cover sm:h-56" />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-2xl font-black">{service.title}</h3>
                  <p className="mt-3 flex-1 text-base leading-7 text-slate-600">{service.summary}</p>
                  <Link to={`/${service.slug}`} className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-red-700 px-5 py-3 font-bold text-white hover:bg-red-800">
                    Learn More <ArrowRight size={17} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CarrierSection />
      <BookingSection />
      <ContactSection />
    </Layout>
  );
}

function ServicePage({ service }) {
  return (
    <Layout>
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <img src={service.image} alt={service.title} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-slate-950/75" />
        <div className="relative mx-auto grid min-h-[500px] max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
          <div>
            <Eyebrow light>Insurance Solutions</Eyebrow>
            <h1 className="mt-3 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">{service.title}</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">{service.description}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link to="/#booking" className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 font-bold hover:bg-blue-500">Book a Consultation <ArrowRight size={18} /></Link>
              <Link to="/" className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3.5 font-bold hover:bg-white/10">Back to Home</Link>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
            <h2 className="text-xl font-black sm:text-2xl">Key Benefits</h2>
            <div className="mt-5 grid gap-3">
              {service.highlights.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl bg-black/20 p-4">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-blue-300" size={20} />
                  <span className="font-semibold text-slate-100">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_.8fr]">
          <div>
            <Eyebrow>Product Overview</Eyebrow>
            <SectionTitle>Understand your options before making a decision.</SectionTitle>
            <p className="mt-5 text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">{service.description}</p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {service.highlights.map((item) => (
                <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <CheckCircle2 className="text-blue-700" size={22} />
                  <p className="mt-3 font-bold text-slate-900">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <QuoteForm interest={service.title} />
        </div>
      </section>

      {service.slug === "childrens-whole-life" && <ChildrensRateTable />}

      <CarrierSection />
      <ContactSection />
    </Layout>
  );
}

function ChildrensRateTable() {
  const rates = [
    { age: "0–4", coverage25: "$10.02", coverage50: "$19.04" },
    { age: "5–9", coverage25: "$12.08", coverage50: "$23.17" },
    { age: "10–14", coverage25: "$13.87", coverage50: "$26.75" },
    { age: "15–17", coverage25: "$17.87", coverage50: "$34.75" },
  ];

  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <Eyebrow>Sample Monthly Rates</Eyebrow>
          <SectionTitle centered>Children’s Whole Life coverage examples.</SectionTitle>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Mutual of Omaha Children’s Whole Life sample rates provided for illustration.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
          <div className="grid grid-cols-3 bg-[#05070d] px-3 py-4 text-center text-sm font-black text-white sm:px-6 sm:text-base">
            <p>Age</p>
            <p>$25,000</p>
            <p>$50,000</p>
          </div>
          {rates.map((rate) => (
            <div key={rate.age} className="grid grid-cols-3 border-t border-slate-200 px-3 py-4 text-center text-sm font-bold text-slate-800 sm:px-6 sm:py-5 sm:text-base">
              <p>{rate.age}</p>
              <p>{rate.coverage25}</p>
              <p>{rate.coverage50}</p>
            </div>
          ))}
        </div>

        <p className="mt-4 text-center text-xs leading-5 text-slate-500 sm:text-sm">
          Rates and availability may vary by state, underwriting, product version, and carrier guidelines. This information is not a guarantee of coverage.
        </p>
      </div>
    </section>
  );
}

function CarrierSection() {
  return (
    <section className="bg-slate-50 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <Eyebrow>Carrier Access</Eyebrow>
        <h2 className="mt-3 text-2xl font-black sm:text-3xl">Compare options from leading insurance companies.</h2>
        <div className="mt-8 overflow-hidden rounded-2xl bg-[#130607] p-4 shadow-xl sm:p-6">
          <img src={carrierLogosImg} alt="Insurance carrier logos" className="mx-auto w-full object-contain" />
        </div>
      </div>
    </section>
  );
}

function BookingSection() {
  const today = useMemo(() => {
    const value = new Date();
    value.setHours(0, 0, 0, 0);
    return value;
  }, []);

  const [selectedDate, setSelectedDate] = useState(today);
  const [visibleMonth, setVisibleMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [selectedTime, setSelectedTime] = useState("");

  const availabilityByDay = useMemo(
    () => ({
      0: { start: "1:00 PM", end: "6:30 PM" },   // Sunday
      1: { start: "8:30 AM", end: "9:00 PM" },   // Monday
      2: { start: "9:00 AM", end: "8:00 PM" },   // Tuesday
      3: { start: "8:30 AM", end: "9:00 PM" },   // Wednesday
      4: { start: "9:00 AM", end: "8:00 PM" },   // Thursday
      5: { start: "8:30 AM", end: "9:00 PM" },   // Friday
      6: { start: "10:00 AM", end: "6:30 PM" },  // Saturday
    }),
    [],
  );

  const times = useMemo(() => {
    const parseTime = (value) => {
      const [time, period] = value.split(" ");
      let [hours, minutes] = time.split(":").map(Number);

      if (period === "PM" && hours !== 12) hours += 12;
      if (period === "AM" && hours === 12) hours = 0;

      return hours * 60 + minutes;
    };

    const formatTime = (totalMinutes) => {
      const hours24 = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;
      const period = hours24 >= 12 ? "PM" : "AM";
      const hours12 = hours24 % 12 || 12;

      return `${hours12.toString().padStart(2, "0")}:${minutes
        .toString()
        .padStart(2, "0")} ${period}`;
    };

    const availability = availabilityByDay[selectedDate.getDay()];
    const startMinutes = parseTime(availability.start);
    const endMinutes = parseTime(availability.end);
    const slots = [];

    // Each consultation lasts 30 minutes, so the final appointment
    // begins 30 minutes before the stated closing time.
    for (let minutes = startMinutes; minutes + 30 <= endMinutes; minutes += 30) {
      slots.push(formatTime(minutes));
    }

    return slots;
  }, [availabilityByDay, selectedDate]);

  useEffect(() => {
    setSelectedTime((currentTime) =>
      times.includes(currentTime) ? currentTime : times[0] || "",
    );
  }, [times]);

  const monthLabel = visibleMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const calendarCells = useMemo(() => {
    const year = visibleMonth.getFullYear();
    const month = visibleMonth.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return [
      ...Array.from({ length: firstWeekday }, () => null),
      ...Array.from({ length: daysInMonth }, (_, index) => new Date(year, month, index + 1)),
    ];
  }, [visibleMonth]);

  const formatDate = (date) =>
    date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });

  const isSameDay = (first, second) =>
    first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate();

  const previousMonth = () => {
    const candidate = new Date(
      visibleMonth.getFullYear(),
      visibleMonth.getMonth() - 1,
      1,
    );
    const currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    if (candidate >= currentMonth) setVisibleMonth(candidate);
  };

  const nextMonth = () =>
    setVisibleMonth(
      new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1),
    );

  return (
    <section id="booking" className="scroll-mt-24 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Schedule a Meeting</Eyebrow>
          <SectionTitle centered>Ready to plan for your family’s future?</SectionTitle>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Choose a date and time, then send William your request.
          </p>
        </div>

        <div className="mt-10 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl lg:grid-cols-[.72fr_1.28fr]">
          <div className="bg-slate-50 p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <img
                src={williamPhoto}
                alt="William Housley"
                className="h-20 w-20 rounded-2xl object-cover object-top"
              />
              <div>
                <h3 className="text-xl font-black">William Housley</h3>
                <p className="text-sm text-slate-500">Housley Life & Finances</p>
              </div>
            </div>
            <div className="mt-6 space-y-3 text-sm font-semibold text-slate-600">
              <p className="flex items-center gap-3"><Clock size={18} /> 30-minute consultation</p>
              <p className="flex items-center gap-3"><CalendarDays size={18} /> {formatDate(selectedDate)}</p>
              <p className="flex items-center gap-3"><Globe2 size={18} /> Eastern Time</p>
              <p className="flex items-center gap-3"><Phone size={18} /> 859-479-4120</p>
              <p className="flex items-center gap-3 break-all"><Mail size={18} /> williamhousley101@gmail.com</p>
            </div>
          </div>

          <form action="https://api.web3forms.com/submit" method="POST" className="p-6 sm:p-8">
            <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
            <input type="hidden" name="subject" value="New Booking Request - Housley Life & Finances" />
            <input type="hidden" name="selected_date" value={formatDate(selectedDate)} />
            <input type="hidden" name="selected_time" value={selectedTime} />

            <div className="grid gap-7 xl:grid-cols-[.92fr_1.08fr]">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl font-black">Select a date</h3>
                  <div className="flex items-center gap-1">
                    <button type="button" onClick={previousMonth} className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 hover:border-blue-500 hover:text-blue-700" aria-label="Previous month">
                      <ChevronLeft size={18} />
                    </button>
                    <button type="button" onClick={nextMonth} className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 hover:border-blue-500 hover:text-blue-700" aria-label="Next month">
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
                <p className="mt-3 text-center text-sm font-black text-slate-700">{monthLabel}</p>
                <div className="mt-4 grid grid-cols-7 gap-1 text-center">
                  {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
                    <span key={`${day}-${index}`} className="py-1 text-xs font-black text-slate-400">{day}</span>
                  ))}
                  {calendarCells.map((date, index) => {
                    if (!date) return <span key={`blank-${index}`} />;
                    const disabled = date < today;
                    const selected = isSameDay(date, selectedDate);
                    return (
                      <button
                        type="button"
                        key={date.toISOString()}
                        disabled={disabled}
                        onClick={() => setSelectedDate(date)}
                        className={`aspect-square rounded-full text-sm font-bold transition ${
                          selected
                            ? "bg-blue-700 text-white shadow-md"
                            : disabled
                              ? "cursor-not-allowed text-slate-300"
                              : "text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                        }`}
                      >
                        {date.getDate()}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-4 rounded-xl bg-blue-50 px-4 py-3 text-center text-sm font-bold text-blue-800">
                  {formatDate(selectedDate)}
                </p>
              </div>

              <div>
                <h3 className="text-xl font-black">Select a preferred time</h3>
                <div className="mt-4 grid max-h-[320px] grid-cols-2 gap-3 overflow-y-auto pr-2 sm:grid-cols-3 xl:grid-cols-2">
                  {times.map((time) => (
                    <button
                      type="button"
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`rounded-xl border px-3 py-3 text-sm font-bold ${
                        selectedTime === time
                          ? "border-blue-700 bg-blue-700 text-white"
                          : "border-slate-200 hover:border-blue-500"
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <input name="name" required className="form-control" placeholder="Full Name" />
                  <input name="phone" required className="form-control" placeholder="Phone Number" />
                  <input name="email" type="email" required className="form-control sm:col-span-2" placeholder="Email Address" />
                  <textarea name="message" className="form-control min-h-28 sm:col-span-2" placeholder="How can William help?" />
                  <button type="submit" className="rounded-full bg-blue-700 px-6 py-3.5 font-black text-white hover:bg-blue-800 sm:col-span-2">
                    Send Booking Request
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 bg-blue-700 py-16 text-white sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.25em] text-blue-100">Secure Your Family’s Future</p>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">Request a personalized insurance quote.</h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-blue-100 sm:text-lg">Complete the form and William will contact you to discuss your options.</p>
          <div className="mt-7 space-y-3 font-bold"><p className="flex items-center gap-3"><Phone size={20} /> 859-479-4120</p><p className="flex items-center gap-3 break-all"><Mail size={20} /> williamhousley101@gmail.com</p><p className="flex items-center gap-3"><BadgeCheck size={20} /> NPN #20254672</p></div>
        </div>
        <QuoteForm interest="General Insurance Inquiry" compact />
      </div>
    </section>
  );
}

function QuoteForm({ interest, compact = false }) {
  return (
    <form action="https://api.web3forms.com/submit" method="POST" className={`rounded-3xl bg-white text-slate-950 shadow-xl ${compact ? "p-6" : "bg-slate-100 p-6 sm:p-8"}`}>
      <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
      <input type="hidden" name="subject" value={`New Quote Request - ${interest}`} />
      <input type="hidden" name="interest" value={interest} />
      <h3 className="text-2xl font-black">Request Your Quote</h3>
      <div className="mt-5 grid gap-3">
        <input name="name" required className="form-control" placeholder="Full Name" />
        <input name="phone" required className="form-control" placeholder="Phone Number" />
        <input name="email" type="email" required className="form-control" placeholder="Email Address" />
        <input name="zip_code" className="form-control" placeholder="ZIP Code" />
        <textarea name="message" className="form-control min-h-28" placeholder="Tell us what you need" />
        <button type="submit" className="rounded-full bg-[#020617] px-6 py-3.5 font-black text-white hover:bg-blue-950">SUBMIT</button>
      </div>
    </form>
  );
}

function SiteFooter() {
  return (
    <footer className="bg-[#05070d] py-10 text-slate-400">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-3">
        <div><img src={logo} alt="Housley Life & Finances" className="h-14 w-auto object-contain" /><p className="mt-4 max-w-sm text-sm leading-6">State Licensed & Regulated Insurance Producer. Housley Life & Finances, partnered with Family First Life.</p></div>
        <div><h3 className="font-black text-white">Contact</h3><div className="mt-3 space-y-2 text-sm"><p>859-479-4120</p><p className="break-all">williamhousley101@gmail.com</p><p>NPN #20254672</p></div></div>
        <div><h3 className="font-black text-white">Services</h3><div className="mt-3 grid gap-2 text-sm">{serviceData.slice(0, 5).map((service) => <Link key={service.slug} to={`/${service.slug}`} className="hover:text-white">{service.title}</Link>)}</div></div>
      </div>
      <div className="mx-auto mt-8 max-w-6xl border-t border-white/10 px-4 pt-6 text-xs sm:px-6">Copyright © 2026 Housley Life & Finances. All rights reserved.</div>
    </footer>
  );
}

function Eyebrow({ children, light = false }) { return <p className={`text-xs font-black uppercase tracking-[0.25em] ${light ? "text-blue-200" : "text-blue-700"}`}>{children}</p>; }
function SectionTitle({ children, centered = false }) { return <h2 className={`mt-3 text-3xl font-black leading-tight sm:text-4xl ${centered ? "mx-auto max-w-3xl text-center" : ""}`}>{children}</h2>; }
function Info({ icon: Icon, label, value }) { return <div className="flex gap-3"><div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-100 text-blue-700"><Icon size={18} /></div><div className="min-w-0"><p className="text-sm font-bold text-slate-500">{label}</p><p className="break-words font-bold text-slate-950">{value}</p></div></div>; }

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      {serviceData.map((service) => <Route key={service.slug} path={`/${service.slug}`} element={<ServicePage service={service} />} />)}
      <Route path="*" element={<HomePage />} />
    </Routes>

  );
}