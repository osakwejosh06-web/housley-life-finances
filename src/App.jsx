import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "./assets/logo.png";
import williamPhoto from "./assets/william-housley.jpg";
import carrierLogosImg from "./assets/carrier-logos.png";

import lifeInsuranceImg from "./assets/services/life-insurance.jpg";
import finalExpenseImg from "./assets/services/final-expense.jpg";
import mortgageImg from "./assets/services/mortgage-protection.jpg";
import taxFreeImg from "./assets/services/tax-free-retirement.jpg";
import secureRetirementImg from "./assets/services/secure-retirement.jpg";
import infiniteBankingImg from "./assets/services/infinite-banking.jpg";
import childrensWholeLifeImg from "./assets/services/childrens-whole-life.jpg";

import LifeInsurance from "./pages/LifeInsurance.jsx";
import FinalExpense from "./pages/FinalExpense.jsx";
import MortgageProtection from "./pages/MortgageProtection.jsx";
import TaxFreeRetirement from "./pages/TaxFreeRetirement.jsx";
import SecureRetirement from "./pages/SecureRetirement.jsx";
import InfiniteBanking from "./pages/InfiniteBanking.jsx";

import {
  Phone,
  Mail,
  MapPin,
  BadgeCheck,
  HeartHandshake,
  Home,
  PiggyBank,
  ShieldCheck,
  CalendarDays,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Menu,
} from "lucide-react";

const WEB3FORMS_ACCESS_KEY = "PASTE_YOUR_WEB3FORMS_ACCESS_KEY_HERE";

const services = [
  {
    icon: HeartHandshake,
    image: lifeInsuranceImg,
    title: "Life Insurance",
    text: "Secure continued protection for your family, ensuring they remain covered even if you switch employer.",
    link: "/life-insurance",
  },
  {
    icon: ShieldCheck,
    image: finalExpenseImg,
    title: "Final Expense",
    text: "A dedicated insurance policy designed to help manage your end-of-life expenses, including funeral and burial costs, and outstanding debts.",
    link: "/final-expense",
  },
  {
    icon: Home,
    image: mortgageImg,
    title: "Mortgage Protection",
    text: "Secure your home against unforeseen events. Ensure your mortgage is covered, allowing your family to retain the home when you pass.",
    link: "/mortgage-protection",
  },
  {
    icon: HeartHandshake,
    image: childrensWholeLifeImg,
    title: "Children's Whole Life",
    text: "Permanent life insurance for children ages 14 days through 17 years, with coverage from $5,000 to $50,000 and options to increase coverage later.",
    link: "/childrens-whole-life",
  },
  {
    icon: PiggyBank,
    image: taxFreeImg,
    title: "Tax-Free Retirement",
    text: "A permanent life insurance variant, offering both cash value accumulation and death benefit. A potential supplement to your retirement strategy.",
    link: "/tax-free-retirement",
  },
  {
    icon: BadgeCheck,
    image: secureRetirementImg,
    title: "Secure Retirement",
    text: "Comprehensive planning that evolves with time, ensuring a comfortable retirement.",
    link: "/secure-retirement",
  },
  {
    icon: CalendarDays,
    image: infiniteBankingImg,
    title: "Infinite Banking",
    text: "Build cash value through permanent life insurance and create greater financial flexibility for future opportunities.",
    link: "/infinite-banking",
  },
];

const benefits = [
  {
    title: "Wide Product Range",
    text: "Compare multiple protection options in one place, including life insurance, final expense, mortgage protection, retirement strategies, and annuity solutions.",
  },
  {
    title: "Diverse Expertise",
    text: "Get guidance across different areas of family protection and financial planning, so every recommendation connects to your bigger picture.",
  },
  {
    title: "Deep Knowledge",
    text: "Understand your choices clearly with simple explanations, honest comparisons, and insight into how each option may serve your family.",
  },
  {
    title: "Hassle-Free Experience",
    text: "William helps simplify the process from first conversation to application, reducing confusion, paperwork stress, and unnecessary pressure.",
  },
  {
    title: "Customized Service",
    text: "Your plan is built around your budget, goals, family needs, and long-term priorities instead of using a one-size-fits-all approach.",
  },
];

const states = [
  "Kentucky",
  "Ohio",
  "Indiana",
  "Georgia",
  "Texas",
  "Florida",
  "New York",
  "Tennessee",
  "Illinois",
  "North Carolina",
  "Arizona",
  "California",
];

const times = [
  "05:00 PM",
  "05:30 PM",
  "06:00 PM",
  "06:30 PM",
  "07:00 PM",
  "07:30 PM",
  "08:00 PM",
  "08:30 PM",
];

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/life-insurance" element={<LifeInsurance />} />
      <Route path="/final-expense" element={<FinalExpense />} />
      <Route path="/mortgage-protection" element={<MortgageProtection />} />
      <Route path="/childrens-whole-life" element={<ChildrensWholeLife />} />
      <Route path="/tax-free-retirement" element={<TaxFreeRetirement />} />
      <Route path="/secure-retirement" element={<SecureRetirement />} />
      <Route path="/infinite-banking" element={<InfiniteBanking />} />
    </Routes>
  );
}

function HomePage() {
  return (
    <div className="min-h-screen bg-[#020617] text-white">
      <Header />

      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,.36),transparent_36%),radial-gradient(circle_at_left,rgba(148,163,184,.20),transparent_35%)]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24 lg:py-28">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="mb-4 inline-flex rounded-full border border-blue-300/30 bg-blue-500/10 px-4 py-2 text-base font-semibold text-blue-200">
              State Licensed & Regulated Insurance Producer
            </p>

            <h1 className="max-w-3xl text-4xl font-black tracking-tight sm:text-5xl lg:text-7xl">
              Protect your family. Build your future.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl sm:leading-9">
              I help families compare life insurance, final expense, mortgage protection, tax-free retirement, and annuity options with clear guidance and no pressure.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href="#booking" className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-lg font-bold text-white shadow-xl shadow-blue-600/30 transition hover:bg-blue-500">
                Let’s Talk <ArrowRight size={18} />
              </a>

              <a href="#services" className="inline-flex items-center justify-center rounded-full border border-white/15 px-7 py-4 text-lg font-bold text-white transition hover:bg-white/10">
                View Services
              </a>
            </div>

            <div className="mt-10 grid max-w-lg grid-cols-3 gap-3 text-center sm:gap-4">
              <Stat title="FFL" text="Partnered" />
              <Stat title="NPN" text="20254672" />
              <Stat title="1:1" text="Guidance" />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="relative">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-blue-600/20 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 p-4 shadow-2xl backdrop-blur sm:rounded-[2.5rem] sm:p-5">
              <div className="min-h-[430px] rounded-[1.5rem] bg-gradient-to-br from-slate-700 via-blue-950 to-slate-950 p-6 sm:min-h-[520px] sm:rounded-[2rem] sm:p-8">
                <div className="flex h-full min-h-[380px] flex-col justify-end rounded-[1.5rem] border border-white/10 bg-[linear-gradient(to_top,rgba(2,6,23,.96),rgba(15,23,42,.30))] p-6 sm:min-h-[460px] sm:p-7">
                  <img
                    src={williamPhoto}
                    alt="William Housley"
                    className="mb-7 h-72 w-72 rounded-full border-4 border-blue-400 object-cover object-top shadow-2xl"
                  />

                  <p className="text-sm uppercase tracking-[0.3em] text-blue-200 sm:text-base">
                    William Housley
                  </p>

                  <h2 className="mt-2 text-3xl font-black sm:text-4xl">
                    Life Insurance & Annuity Professional
                  </h2>

                  <p className="mt-4 max-w-md text-lg leading-8 text-slate-300">
                    “It’s not about how much life insurance you need. It’s about how much your family needs when you’re not here.”
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="bg-white py-20 text-slate-950">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="text-base font-black uppercase tracking-[0.25em] text-blue-700">
              Empowering Your Financial Future
            </p>

            <h2 className="mt-3 text-4xl font-black md:text-5xl">
              Tailored solutions for life insurance and retirement planning.
            </h2>

            <div className="mt-6 space-y-5 text-xl leading-9 text-slate-700">
              <p>
                I’m William Housley with Housley Life & Finances, partnered with Family First Life. My mission is to help families make confident financial protection decisions without confusion, pressure, or guesswork.
              </p>

              <p>
                Many families are underinsured and do not realize it until it is too late. I help clients compare options, understand living benefits, protect their home, and build a plan that fits their budget.
              </p>

              <p>
                Whether you need life insurance, final expense coverage, mortgage protection, tax-free retirement strategies, or annuity guidance, I will walk you through your options clearly.
              </p>

              <p className="font-semibold text-slate-950">
                Let’s get together and put a life plan in place that will protect, prepare, and provide for your family’s future.
              </p>
            </div>
          </div>

          <div className="rounded-[2rem] bg-slate-100 p-6 sm:p-8">
            <h3 className="text-3xl font-black">Life Insurance & Retirement Planning</h3>

            <div className="mt-6 space-y-5">
              <Info icon={BadgeCheck} label="National Producer Number" value="20254672" />
              <Info icon={Phone} label="Contact Number" value="859-479-4120" />
              <Info icon={Mail} label="Email" value="williamhousley101@gmail.com" />
              <Info icon={MapPin} label="Company" value="Housley Life & Finances" />
            </div>

            <div className="mt-8 rounded-2xl bg-[#020617] p-6 text-white">
              <p className="text-lg text-blue-300">Signature</p>
              <p className="mt-3 font-serif text-4xl">William Housley</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-100 py-20 text-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="text-base font-black uppercase tracking-[0.25em] text-blue-700">
                Get Started
              </p>

              <h2 className="mt-3 text-4xl font-black md:text-5xl">
                Benefits of working with William Housley
              </h2>
            </div>

            <p className="text-xl leading-9 text-slate-700">
              Unlike advisors limited in their offerings, William helps families compare different options for funeral expenses, home loan protection, living benefits, retirement planning, and long-term family protection.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="rounded-3xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <CheckCircle2 className="text-blue-700" />
                <h3 className="mt-5 text-2xl font-black">{benefit.title}</h3>
                <p className="mt-3 text-base leading-7 text-slate-600">
                  {benefit.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="bg-white py-20 text-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-center text-5xl font-black text-blue-800">
              Our Expertise
            </h2>
            <div className="mx-auto mt-6 h-1 w-60 bg-red-700"></div>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div key={service.title} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
                <img src={service.image} alt={service.title} className="h-72 w-full object-cover" />

                <div className="px-6 pb-8 pt-8 text-center">
                  <h3 className="text-4xl font-black text-slate-900">{service.title}</h3>

                  <p className="mx-auto mt-5 max-w-md text-xl leading-10 text-slate-700">
                    {service.text}
                  </p>

                  <Link
                    to={service.link}
                    onClick={() => window.scrollTo(0, 0)}
                    className="mx-auto mt-8 block w-fit bg-red-700 px-10 py-4 text-xl font-bold text-white transition hover:bg-red-800"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CarrierSection />
      <LicenseSection />
      <BookingSection />
      <ContactSection />
      <Footer />
    </div>
  );
}


function ChildrensWholeLife() {
  const rates = [
    { age: "0–4", coverage25: "$10.02", coverage50: "$19.04" },
    { age: "5–9", coverage25: "$12.08", coverage50: "$23.17" },
    { age: "10–14", coverage25: "$13.87", coverage50: "$26.75" },
    { age: "15–17", coverage25: "$17.87", coverage50: "$34.75" },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Header />

      <section className="bg-[#020617] py-20 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-base font-black uppercase tracking-[0.25em] text-blue-300">
              Family Protection
            </p>
            <h1 className="mt-4 text-4xl font-black sm:text-5xl lg:text-6xl">
              Children&apos;s Whole Life Insurance
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-9 text-slate-300">
              Permanent life insurance that parents or grandparents can purchase for a child, helping protect the child&apos;s future insurability even if health conditions develop later.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="/#booking"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-lg font-bold text-white transition hover:bg-blue-500"
              >
                Request Information <ArrowRight size={18} />
              </a>
              <Link
                to="/"
                onClick={() => window.scrollTo(0, 0)}
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-4 text-lg font-bold text-white transition hover:bg-white/10"
              >
                Back to Home
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 p-4 shadow-2xl">
            <img
              src={childrensWholeLifeImg}
              alt="Parents lifting their smiling baby outdoors"
              className="h-[420px] w-full rounded-[1.5rem] object-cover object-center"
            />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_.95fr]">
            <div>
              <p className="text-base font-black uppercase tracking-[0.25em] text-blue-700">
                Product Overview
              </p>
              <h2 className="mt-3 text-4xl font-black md:text-5xl">
                Coverage designed to grow with your child.
              </h2>
              <p className="mt-6 text-xl leading-9 text-slate-700">
                Children&apos;s Whole Life provides permanent coverage at a young age. The policy can help preserve future insurability and may allow additional coverage to be purchased later without new evidence of insurability, subject to policy terms.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <FeatureCard title="Issue Ages" text="Available for children from 14 days old through age 17." />
                <FeatureCard title="Face Amounts" text="Coverage options range from $5,000 to $50,000." />
                <FeatureCard title="Simple Application" text="Limited health questions and no medical examination." />
                <FeatureCard title="Level Protection" text="Rates never increase and benefits never decrease." />
                <FeatureCard title="Future Coverage" text="Additional coverage may be purchased later without evidence of insurability." />
                <FeatureCard title="Growth Potential" text="Future purchase options may provide up to $250,000 in additional coverage, subject to policy terms." />
              </div>
            </div>

            <div className="rounded-[2rem] bg-slate-100 p-6 sm:p-8">
              <h3 className="text-3xl font-black">Sample Monthly Rates</h3>
              <p className="mt-3 text-base leading-7 text-slate-600">
                Mutual of Omaha Children&apos;s Whole Life sample rates provided for illustration.
              </p>

              <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="grid grid-cols-3 bg-[#020617] px-4 py-4 text-center font-black text-white">
                  <p>Age</p>
                  <p>$25,000</p>
                  <p>$50,000</p>
                </div>

                {rates.map((rate) => (
                  <div key={rate.age} className="grid grid-cols-3 border-t border-slate-200 px-4 py-4 text-center text-lg font-semibold">
                    <p>{rate.age}</p>
                    <p>{rate.coverage25}</p>
                    <p>{rate.coverage50}</p>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-sm leading-6 text-slate-500">
                Rates and availability may vary by state, underwriting, product version, and carrier guidelines. This information is not a guarantee of coverage.
              </p>

              <a
                href="/#booking"
                className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-blue-700 px-7 py-4 text-lg font-black text-white transition hover:bg-blue-800"
              >
                Speak With William
              </a>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
      <Footer />
    </div>
  );
}

function FeatureCard({ title, text }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <CheckCircle2 className="text-blue-700" />
      <h3 className="mt-4 text-2xl font-black">{title}</h3>
      <p className="mt-3 text-base leading-7 text-slate-600">{text}</p>
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/95 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-5 sm:px-6">
        <Link
          to="/"
          onClick={() => window.scrollTo(0, 0)}
          className="relative flex h-20 min-w-[240px] items-center overflow-visible"
        >
          <img
            src={logo}
            alt="Housley Life & Finances Logo"
            className="absolute -left-[180px] top-1/2 h-[360px] w-auto max-w-none -translate-y-[47%] object-contain"
          />
        </Link>

        <div className="hidden flex-1 items-center justify-center gap-8 text-sm font-black text-slate-100 xl:gap-10 xl:text-base lg:flex">
          <Link to="/" onClick={() => window.scrollTo(0, 0)} className="rounded-full px-3 py-2 hover:bg-white/10">
            HOME
          </Link>

          <div className="group relative">
            <button className="flex items-center gap-2 rounded-full px-3 py-2 hover:bg-white/10">
              INSURANCE SERVICES <ChevronDown size={18} />
            </button>

            <div className="invisible absolute left-0 top-full z-50 mt-4 w-96 rounded-xl bg-black p-4 opacity-0 shadow-2xl transition-all duration-200 group-hover:visible group-hover:opacity-100">
              {services.map((service) => (
                <Link
                  key={service.title}
                  to={service.link}
                  onClick={() => window.scrollTo(0, 0)}
                  className="block rounded-lg px-5 py-4 text-lg font-bold uppercase tracking-wide text-white hover:bg-white/10"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          <a href="#about" className="rounded-full px-3 py-2 hover:bg-white/10">ABOUT</a>
          <a href="#booking" className="rounded-full px-3 py-2 hover:bg-white/10">BOOKING</a>
          <a href="#contact" className="rounded-full px-3 py-2 hover:bg-white/10">CONTACT US</a>
        </div>

        <a
          href="tel:8594794120"
          className="hidden shrink-0 whitespace-nowrap rounded-full bg-white px-6 py-3 text-base font-black text-slate-950 transition hover:bg-blue-100 xl:inline-flex"
        >
          859-479-4120
        </a>

        <button className="grid h-12 w-12 place-items-center rounded-full border border-white/10 lg:hidden">
          <Menu size={24} />
        </button>
      </nav>
    </header>
  );
}

function CarrierSection() {
  return (
    <section className="bg-slate-50 py-20 text-slate-950">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
        <p className="text-base font-black uppercase tracking-[0.25em] text-blue-700">
          Carrier Access
        </p>

        <h2 className="mt-3 text-4xl font-black md:text-5xl">
          Check out rates from leading insurance companies.
        </h2>

        <div className="mt-12 overflow-hidden rounded-3xl bg-[#130607] p-6 shadow-2xl">
          <img
            src={carrierLogosImg}
            alt="Insurance carrier logos"
            className="mx-auto w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}

function LicenseSection() {
  return (
    <section id="licenses" className="bg-[#020617] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-base font-black uppercase tracking-[0.25em] text-blue-300">
              Licenses & Credentials
            </p>
            <h2 className="mt-3 text-4xl font-black md:text-5xl">
              Licensed to help families across multiple states.
            </h2>
            <p className="mt-5 text-xl leading-9 text-slate-300">
              NPN #20254672. Replace these states with the exact states where William is licensed.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {states.map((state) => (
              <div key={state} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center text-base font-semibold text-slate-200">
                {state}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BookingSection() {
  const [selectedDate, setSelectedDate] = useState("May 25, 2026");
  const [selectedTime, setSelectedTime] = useState("05:00 PM");

  return (
    <section id="booking" className="bg-white py-24 text-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-base font-black uppercase tracking-[0.25em] text-blue-700">
            Schedule a Meeting
          </p>
          <h2 className="mt-3 text-4xl font-black text-blue-800 md:text-6xl">
            Ready to plan for your family’s future?
          </h2>
          <p className="mt-5 text-2xl font-semibold text-slate-600">
            Book a meeting below to discover your options.
          </p>
        </div>

        <div className="mt-14 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl">
          <div className="grid lg:grid-cols-[0.85fr_1.6fr]">
            <div className="border-b border-slate-200 p-6 sm:p-8 lg:border-b-0 lg:border-r">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="h-24 w-24 overflow-hidden rounded-2xl bg-blue-50 p-2">
                  <img src={williamPhoto} alt="William Housley" className="h-full w-full rounded-xl object-cover object-top" />
                </div>

                <div>
                  <h3 className="text-3xl font-black">William Housley</h3>
                  <p className="text-lg text-slate-500">Housley Life & Finances</p>
                </div>
              </div>

              <div className="mt-8 space-y-4 text-base font-semibold text-slate-600">
                <p className="flex items-center gap-3"><Clock size={20} /> 30 min</p>
                <p className="flex items-center gap-3"><CalendarDays size={20} /> {selectedDate}</p>
                <p className="flex items-center gap-3"><Phone size={20} /> 859-479-4120</p>
                <p className="flex items-center gap-3"><Mail size={20} /> williamhousley101@gmail.com</p>
              </div>

              <p className="mt-8 rounded-2xl bg-blue-50 p-5 text-base leading-7 text-slate-700">
                Select a date and time, then complete the short form. The booking request will be emailed to William.
              </p>
            </div>

            <div className="grid gap-8 p-6 sm:p-8 xl:grid-cols-[1fr_0.9fr]">
              <div>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-2xl font-black">Select Date & Time</h3>

                  <div className="flex items-center gap-3">
                    <button type="button" className="rounded-full p-3 text-slate-500 hover:bg-slate-100">
                      <ChevronLeft size={20} />
                    </button>
                    <p className="text-lg font-bold">May 2026</p>
                    <button type="button" className="rounded-full bg-blue-50 p-3 text-blue-700 hover:bg-blue-100">
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-7 gap-2 text-center text-sm sm:gap-3 sm:text-base">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                    <p key={day} className="font-bold text-slate-700">{day}</p>
                  ))}

                  {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
                    const activeDays = [25, 26, 27, 28, 29, 30];
                    const isActive = activeDays.includes(day);
                    const dateLabel = `May ${day}, 2026`;

                    return (
                      <button
                        type="button"
                        key={day}
                        onClick={() => isActive && setSelectedDate(dateLabel)}
                        className={`h-10 rounded-full font-semibold transition sm:h-11 ${
                          selectedDate === dateLabel
                            ? "bg-blue-700 text-white shadow-lg shadow-blue-700/20"
                            : isActive
                              ? "bg-blue-50 text-blue-700 hover:bg-blue-100"
                              : "text-slate-300"
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-8">
                  <p className="text-lg font-bold">Time zone</p>
                  <p className="mt-3 flex items-center gap-3 text-base text-slate-600">
                    <Globe2 size={18} /> GMT-04:00 America/New_York (EDT)
                  </p>
                </div>
              </div>

              <form
                action="https://api.web3forms.com/submit"
                method="POST"
                className="rounded-[1.5rem] bg-slate-50 p-5"
              >
                <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
                <input type="hidden" name="subject" value="New Booking Request - Housley Life & Finances" />
                <input type="hidden" name="to_email" value="williamhousley101@gmail.com" />
                <input type="hidden" name="selected_date" value={selectedDate} />
                <input type="hidden" name="selected_time" value={selectedTime} />

                <h3 className="text-xl font-black">Available Times</h3>

                <div className="mt-4 max-h-[260px] space-y-3 overflow-y-auto pr-2">
                  {times.map((time) => (
                    <button
                      type="button"
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`w-full rounded-xl border px-6 py-4 text-lg font-bold transition ${
                        selectedTime === time
                          ? "border-blue-700 bg-blue-700 text-white"
                          : "border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white"
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>

                <div className="mt-6 grid gap-3">
                  <input name="name" required className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-base outline-none focus:border-blue-500" placeholder="Full Name" />
                  <input name="phone" required className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-base outline-none focus:border-blue-500" placeholder="Phone Number" />
                  <input name="email" type="email" required className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-base outline-none focus:border-blue-500" placeholder="Email Address" />
                  <textarea name="message" className="min-h-24 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-base outline-none focus:border-blue-500" placeholder="Tell William what you need help with" />

                  <button type="submit" className="rounded-full bg-blue-700 px-7 py-4 text-lg font-black text-white transition hover:bg-blue-800">
                    Send Booking Request
                  </button>
                </div>

                <p className="mt-4 text-sm leading-6 text-slate-500">
                  Selected: {selectedDate} at {selectedTime}
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="bg-blue-700 py-20 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-start">
        <div>
          <p className="text-base font-black uppercase tracking-[0.25em] text-blue-100">
            Secure Your Family’s Financial Future Now
          </p>
          <h2 className="mt-3 text-4xl font-black md:text-6xl">
            Request your life insurance quote.
          </h2>
          <p className="mt-5 max-w-xl text-xl leading-9 text-blue-100">
            Fill out the form below and William will contact you shortly.
          </p>

          <div className="mt-8 space-y-4 text-lg font-bold">
            <p className="flex items-center gap-3"><Phone size={22} /> 859-479-4120</p>
            <p className="flex items-center gap-3"><Mail size={22} /> williamhousley101@gmail.com</p>
            <p className="flex items-center gap-3"><BadgeCheck size={22} /> NPN #20254672</p>
          </div>
        </div>

        <form
          action="https://api.web3forms.com/submit"
          method="POST"
          className="rounded-[2rem] bg-white p-6 text-slate-950 shadow-2xl sm:p-8"
        >
          <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
          <input type="hidden" name="subject" value="New Quote Request - Housley Life & Finances" />
          <input type="hidden" name="to_email" value="williamhousley101@gmail.com" />

          <h3 className="text-3xl font-black">Request Your Life Insurance Quote</h3>

          <div className="mt-6 grid gap-4">
            <input name="name" required className="rounded-2xl border border-slate-200 px-5 py-4 text-base outline-none focus:border-blue-500" placeholder="Full Name" />
            <input name="phone" required className="rounded-2xl border border-slate-200 px-5 py-4 text-base outline-none focus:border-blue-500" placeholder="Phone Number" />
            <input name="email" type="email" required className="rounded-2xl border border-slate-200 px-5 py-4 text-base outline-none focus:border-blue-500" placeholder="Email Address" />
            <input name="zip_code" className="rounded-2xl border border-slate-200 px-5 py-4 text-base outline-none focus:border-blue-500" placeholder="ZIP Code" />

            <select name="interest" required className="rounded-2xl border border-slate-200 px-5 py-4 text-base outline-none focus:border-blue-500">
              <option value="">What are you interested in?</option>
              <option>Life Insurance</option>
              <option>Final Expense</option>
              <option>Mortgage Protection</option>
              <option>Children's Whole Life</option>
              <option>Tax-Free Retirement</option>
              <option>Secure Retirement</option>
              <option>Infinite Banking</option>
            </select>

            <textarea name="message" className="min-h-32 rounded-2xl border border-slate-200 px-5 py-4 text-base outline-none focus:border-blue-500" placeholder="Tell us a little about what you need" />

            <button type="submit" className="rounded-full bg-[#020617] px-7 py-4 text-lg font-black text-white transition hover:bg-blue-950">
              SUBMIT
            </button>
          </div>

          <p className="mt-4 text-sm leading-6 text-slate-500">
            By submitting this form, you agree to be contacted about insurance options.
          </p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#020617] px-4 py-12 text-slate-400 sm:px-6">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <img src={logo} alt="Housley Life & Finances Logo" className="h-20 w-auto object-contain" />
          <p className="mt-5 max-w-sm text-base leading-7">
            State Licensed & Regulated Insurance Producer. Housley Life & Finances, partnered with Family First Life.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-black text-white">Need Help?</h3>
          <div className="mt-4 space-y-3 text-base">
            <p>859-479-4120</p>
            <p>williamhousley101@gmail.com</p>
            <p>NPN #20254672</p>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-black text-white">Our Expertise</h3>
          <div className="mt-4 grid gap-2 text-base">
            {services.map((service) => (
              <Link key={service.title} to={service.link} onClick={() => window.scrollTo(0, 0)} className="hover:text-white">
                {service.title}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-base md:flex-row md:items-center md:justify-between">
        <p>Copyright © 2026 Housley Life & Finances. All rights reserved.</p>
        <p>Privacy Policy | Terms of Service</p>
      </div>
    </footer>
  );
}

function Stat({ title, text }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="text-xl font-black sm:text-2xl">{title}</p>
      <p className="text-sm text-slate-400">{text}</p>
    </div>
  );
}

function Info({ icon: Icon, label, value }) {
  return (
    <div className="flex gap-4">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-100 text-blue-700">
        <Icon size={20} />
      </div>

      <div>
        <p className="text-base font-bold text-slate-500">{label}</p>
        <p className="break-words text-lg font-bold text-slate-950">{value}</p>
      </div>
    </div>
  );

} 