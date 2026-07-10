import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import lifeInsuranceImg from "../assets/services/life-insurance.jpg";
import carrierLogos from "../assets/carrier-logos.png";

import {
  Phone,
  Mail,
  BadgeCheck,
  CalendarDays,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Menu,
} from "lucide-react";

const benefits = [
  "Wide Product Range",
  "Diverse Expertise",
  "Deep Knowledge",
  "Hassle-Free Experience",
  "Customized Service",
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

export default function LifeInsurance() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Header />

      <section className="relative min-h-[760px] overflow-hidden text-white">
        <img
          src={lifeInsuranceImg}
          alt="Life Insurance Family"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/55" />

        <div className="relative mx-auto flex min-h-[760px] max-w-7xl flex-col justify-center px-6 py-24">
          <div className="max-w-5xl text-center md:text-left">
            <h1 className="text-center text-6xl font-black uppercase tracking-[0.18em] text-white md:text-7xl">
              Life Insurance
            </h1>

            <p className="mt-8 text-center text-2xl font-semibold uppercase tracking-[0.12em] md:text-3xl">
              Taking steps towards a secure tomorrow for your family
            </p>

            <div className="mt-16 space-y-8">
              {[
                "No Health Exam Required",
                "Cash Back Options Available",
                "Protect Your Mortgage",
                "Income Replacement",
                "Leave A Family Legacy Behind",
              ].map((item) => (
                <div key={item} className="flex items-center gap-4 text-3xl font-black uppercase md:text-4xl">
                  <Check className="h-10 w-10 shrink-0 text-white" strokeWidth={5} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <a
              href="#quote"
              className="mt-12 inline-flex rounded-full bg-red-700 px-14 py-5 text-2xl font-black uppercase tracking-widest text-white shadow-xl transition hover:bg-red-800"
            >
              Get Started
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <img
            src={carrierLogos}
            alt="Insurance carrier logos"
            className="mx-auto w-full max-w-6xl object-contain"
          />
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_.85fr]">
          <div>
            <p className="text-lg font-black uppercase tracking-[0.25em] text-blue-700">
              Life Insurance Explained
            </p>

            <h2 className="mt-4 text-5xl font-black leading-tight md:text-6xl">
              Affordable protection for the people who depend on you.
            </h2>

            <p className="mt-8 text-2xl leading-10 text-slate-700">
              Life insurance can help protect your family if you are no longer here to provide for them. The right coverage may help with mortgage payments, college costs, final expenses, debts, income replacement, and long-term family stability.
            </p>

            <p className="mt-6 text-2xl leading-10 text-slate-700">
              William can help you review your situation and compare options so you can choose a policy that fits your family, budget, health, and long-term goals.
            </p>

            <div className="mt-12">
              <h3 className="text-4xl font-black">Types of Life Insurance</h3>

              <div className="mt-8 grid gap-6">
                <LifeType title="Term Life Insurance" text="Coverage for a specific period, such as 10, 20, or 30 years. It is often cost-effective and can be used for income replacement, mortgage protection, or family protection during key years." />
                <LifeType title="Whole Life Insurance" text="Permanent coverage designed to last your entire life as long as premiums are paid. It includes a death benefit and can build cash value over time." />
                <LifeType title="Universal Life Insurance" text="Permanent life insurance with more flexibility. It may allow adjustments to premiums and death benefits while also building cash value." />
                <LifeType title="Accidental Death Insurance" text="Coverage designed for accidental non-natural deaths. It is often used as an add-on to strengthen an existing life insurance plan." />
                <LifeType title="Cash Back Term Insurance" text="A term insurance option where premiums may be returned at the end of the term if conditions are met. This is often called Return of Premium life insurance." />
              </div>
            </div>
          </div>

          <QuoteForm />
        </div>
      </section>

      <BenefitsSection />
      <WhyLifeInsuranceSection />
      <ChildrenCoverageSection />
      <BookingSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#020617]/95 text-white backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" onClick={() => window.scrollTo(0, 0)} className="flex items-center gap-3">
          <img src={logo} alt="Family First Life Logo" className="h-12 w-auto rounded-md bg-white p-1 sm:h-14" />
          <div className="hidden sm:block">
            <p className="text-lg font-black leading-none">Housley Life & Finances</p>
            <p className="text-sm text-slate-400">Family First Life</p>
          </div>
        </Link>

        <div className="hidden items-center gap-3 text-base font-bold text-slate-200 lg:flex">
          <Link to="/" onClick={() => window.scrollTo(0, 0)} className="rounded-full px-4 py-2 hover:bg-white/10">
            HOME
          </Link>
          <Link to="/life-insurance" onClick={() => window.scrollTo(0, 0)} className="rounded-full px-4 py-2 hover:bg-white/10">
            LIFE INSURANCE
          </Link>
          <a href="#booking" className="rounded-full px-4 py-2 hover:bg-white/10">BOOKING</a>
          <a href="#contact" className="rounded-full px-4 py-2 hover:bg-white/10">CONTACT US</a>
        </div>

        <a href="tel:8594794120" className="hidden rounded-full bg-white px-5 py-2.5 text-base font-bold text-slate-950 transition hover:bg-blue-100 md:inline-flex">
          859-479-4120
        </a>

        <button className="grid h-11 w-11 place-items-center rounded-full border border-white/10 lg:hidden">
          <Menu size={22} />
        </button>
      </nav>
    </header>
  );
}

function QuoteForm() {
  return (
    <form id="quote" className="rounded-[2rem] bg-slate-100 p-6 shadow-xl sm:p-8">
      <p className="text-lg font-black uppercase tracking-[0.25em] text-blue-700">
        Free Personalized Quote
      </p>

      <h3 className="mt-3 text-4xl font-black">Let’s get you covered.</h3>

      <div className="mt-6 grid gap-4">
        <input className="rounded-2xl border border-slate-200 px-5 py-4 text-lg outline-none focus:border-blue-500" placeholder="First Name *" />
        <input className="rounded-2xl border border-slate-200 px-5 py-4 text-lg outline-none focus:border-blue-500" placeholder="Last Name *" />
        <input className="rounded-2xl border border-slate-200 px-5 py-4 text-lg outline-none focus:border-blue-500" placeholder="Phone *" />
        <input className="rounded-2xl border border-slate-200 px-5 py-4 text-lg outline-none focus:border-blue-500" placeholder="Email *" />
        <input className="rounded-2xl border border-slate-200 px-5 py-4 text-lg outline-none focus:border-blue-500" placeholder="Date of Birth *" />
        <input className="rounded-2xl border border-slate-200 px-5 py-4 text-lg outline-none focus:border-blue-500" placeholder="State *" />

        <button type="button" className="rounded-full bg-red-700 px-7 py-4 text-xl font-black text-white transition hover:bg-red-800">
          Get My Quote
        </button>
      </div>

      <p className="mt-4 text-base leading-7 text-slate-500">
        This form is a preview. Connect it to Web3Forms, EmailJS, GoHighLevel, or a backend before launch.
      </p>
    </form>
  );
}

function LifeType({ title, text }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7">
      <h4 className="text-3xl font-black text-slate-950">{title}</h4>
      <p className="mt-4 text-xl leading-9 text-slate-700">{text}</p>
    </div>
  );
}

function BenefitsSection() {
  return (
    <section className="bg-slate-100 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="text-lg font-black uppercase tracking-[0.25em] text-blue-700">
              Benefits of Working With
            </p>

            <h2 className="mt-3 text-5xl font-black md:text-6xl">
              William Housley
            </h2>
          </div>

          <p className="text-2xl leading-10 text-slate-700">
            William works with families to compare multiple coverage options instead of forcing everyone into one solution.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {benefits.map((item) => (
            <div key={item} className="rounded-3xl bg-white p-7 shadow-sm">
              <CheckCircle2 className="text-blue-700" />
              <h3 className="mt-5 text-2xl font-black">{item}</h3>
              <p className="mt-3 text-lg leading-8 text-slate-600">
                Clear guidance, multiple choices, and a simpler process for finding the right policy.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyLifeInsuranceSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
        <div>
          <p className="text-lg font-black uppercase tracking-[0.25em] text-blue-700">
            Why Buy Life Insurance?
          </p>

          <h2 className="mt-3 text-5xl font-black md:text-6xl">
            Life is expensive. Protection matters.
          </h2>

          <div className="mt-6 space-y-5 text-2xl leading-10 text-slate-700">
            <p>Unexpected loss can create serious financial pressure for a family. Life insurance helps reduce that pressure by providing money when loved ones may need it most.</p>
            <p>Coverage is not only for the main breadwinner. Caregivers, spouses, and other family members can also create a major financial impact if they are gone.</p>
          </div>
        </div>

        <div className="rounded-[2rem] bg-slate-100 p-8">
          <h3 className="text-4xl font-black">How much coverage do I need?</h3>

          <p className="mt-4 text-2xl leading-10 text-slate-700">
            A simple way to think about coverage is the LIFE method:
          </p>

          <div className="mt-6 grid gap-4">
            <LifeAcronym letter="L" title="Liabilities" text="Help pay outstanding debts and financial obligations." />
            <LifeAcronym letter="I" title="Income" text="Replace several years of income for your family." />
            <LifeAcronym letter="F" title="Final Expenses" text="Cover funeral, burial, and end-of-life costs." />
            <LifeAcronym letter="E" title="Education" text="Support college funding, legacy goals, or future needs." />
          </div>
        </div>
      </div>
    </section>
  );
}

function ChildrenCoverageSection() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
        <div>
          <h2 className="text-5xl font-black md:text-6xl">
            Do I need life insurance for my kids?
          </h2>

          <p className="mt-6 text-2xl leading-10 text-slate-700">
            Coverage for children is often about protecting future insurability and creating a foundation.
          </p>

          <p className="mt-5 text-2xl leading-10 text-slate-700">
            Some child policies may offer lifetime protection and cash value growth. William can help compare options and explain what makes sense for your family.
          </p>
        </div>

        <div>
          <h2 className="text-5xl font-black md:text-6xl">
            What’s the first step?
          </h2>

          <p className="mt-6 text-2xl leading-10 text-slate-700">
            The first step is getting a personalized quote. Premiums are based on age, health, habits, coverage goals, and the type of policy selected.
          </p>

          <a href="#booking" className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-700 px-8 py-4 text-xl font-black text-white shadow-xl shadow-blue-700/20 hover:bg-blue-800">
            Book a Meeting <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

function BookingSection() {
  return (
    <section id="booking" className="bg-white py-24 text-slate-950">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-lg font-black uppercase tracking-[0.25em] text-blue-700">
            Schedule a Meeting
          </p>

          <h2 className="mt-3 text-5xl font-black text-blue-800 md:text-6xl">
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
                  <img src={logo} alt="Family First Life" className="h-full w-full object-contain" />
                </div>

                <div>
                  <h3 className="text-3xl font-black">William Housley</h3>
                  <p className="text-lg text-slate-500">Housley Life & Finances</p>
                </div>
              </div>

              <div className="mt-8 space-y-4 text-base font-semibold text-slate-600">
                <p className="flex items-center gap-3"><Clock size={20} /> 30 min</p>
                <p className="flex items-center gap-3"><CalendarDays size={20} /> Select a date & time</p>
                <p className="flex items-center gap-3"><Phone size={20} /> 859-479-4120</p>
                <p className="flex items-center gap-3"><Mail size={20} /> williamhousley101@gmail.com</p>
              </div>
            </div>

            <div className="grid gap-8 p-6 sm:p-8 xl:grid-cols-[1fr_0.85fr]">
              <div>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-2xl font-black">Select Date & Time</h3>

                  <div className="flex items-center gap-3">
                    <button className="rounded-full p-3 text-slate-500 hover:bg-slate-100"><ChevronLeft size={20} /></button>
                    <p className="text-lg font-bold">May 2026</p>
                    <button className="rounded-full bg-blue-50 p-3 text-blue-700 hover:bg-blue-100"><ChevronRight size={20} /></button>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-7 gap-2 text-center text-sm sm:gap-3 sm:text-base">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                    <p key={day} className="font-bold text-slate-700">{day}</p>
                  ))}

                  {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                    <button key={day} className={`h-10 rounded-full font-semibold transition sm:h-11 ${
                      [25, 26, 27, 28, 29, 30].includes(day)
                        ? day === 25
                          ? "bg-blue-700 text-white shadow-lg shadow-blue-700/20"
                          : "bg-blue-50 text-blue-700 hover:bg-blue-100"
                        : "text-slate-300"
                    }`}>
                      {day}
                    </button>
                  ))}
                </div>

                <div className="mt-8">
                  <p className="text-lg font-bold">Time zone</p>
                  <p className="mt-3 flex items-center gap-3 text-base text-slate-600">
                    <Globe2 size={18} /> GMT-04:00 America/New_York (EDT)
                  </p>
                </div>
              </div>

              <div className="max-h-[440px] space-y-4 overflow-y-auto pr-2">
                {times.map((time) => (
                  <button key={time} className="w-full rounded-xl border border-blue-700 px-6 py-4 text-lg font-bold text-blue-700 transition hover:bg-blue-700 hover:text-white">
                    {time}
                  </button>
                ))}
              </div>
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
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2 lg:items-start">
        <div>
          <p className="text-lg font-black uppercase tracking-[0.25em] text-blue-100">
            Secure Your Family’s Financial Future Now
          </p>

          <h2 className="mt-3 text-5xl font-black md:text-6xl">
            Request your life insurance quote.
          </h2>

          <p className="mt-5 max-w-xl text-2xl leading-10 text-blue-100">
            Fill out the form below and William will contact you shortly.
          </p>

          <div className="mt-8 space-y-4 text-xl font-bold">
            <p className="flex items-center gap-3"><Phone size={24} /> 859-479-4120</p>
            <p className="flex items-center gap-3"><Mail size={24} /> williamhousley101@gmail.com</p>
            <p className="flex items-center gap-3"><BadgeCheck size={24} /> NPN #20254672</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#020617] px-4 py-12 text-slate-400 sm:px-6">
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-base md:flex-row md:items-center md:justify-between">
        <p>Copyright © 2026 Housley Life & Finances. All rights reserved.</p>
        <p>Privacy Policy | Terms of Service</p>
      </div>
    </footer>
  );
}

function LifeAcronym({ letter, title, text }) {
  return (
    <div className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm">
      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue-700 text-xl font-black text-white">
        {letter}
      </div>

      <div>
        <h4 className="text-2xl font-black">{title}</h4>
        <p className="mt-1 text-lg leading-8 text-slate-600">{text}</p>
      </div>
    </div>
  );
}