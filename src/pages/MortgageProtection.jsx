import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/Logo.png";
import mortgageImg from "../assets/services/mortgage-protection.jpg";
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

export default function MortgageProtection() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Header />

      <section className="relative min-h-[760px] overflow-hidden text-white">
        <img
          src={mortgageImg}
          alt="Mortgage Protection"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/55" />

        <div className="relative mx-auto flex min-h-[760px] max-w-7xl flex-col justify-center px-6 py-24">
          <div className="max-w-6xl">
            <h1 className="text-center text-5xl font-black uppercase tracking-[0.15em] md:text-7xl">
              Mortgage Protection
            </h1>

            <p className="mt-8 text-center text-2xl font-semibold uppercase tracking-[0.12em] md:text-3xl">
              Safeguarding your most important investment
            </p>

            <div className="mt-16 space-y-8">
              {[
                "No Health Exam Required",
                "Fixed Payment Rates",
                "Cash Back Option / Pay House Off Early",
                "Coverage For Major Illnesses",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4 text-3xl font-black uppercase md:text-4xl"
                >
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
              Understanding Mortgage Protection
            </p>

            <h2 className="mt-4 text-5xl font-black leading-tight md:text-6xl">
              A safety net designed to help protect your home and your family.
            </h2>

            <p className="mt-8 text-2xl leading-10 text-slate-700">
              Mortgage protection insurance can help your loved ones keep the
              home if something happens to you. The policy benefit may help pay
              off the mortgage or support monthly payments so your family is not
              left with the burden alone.
            </p>

            <p className="mt-6 text-2xl leading-10 text-slate-700">
              For many families, the home is their largest financial
              responsibility. Mortgage protection gives your loved ones a
              stronger chance to remain in the home while adjusting to a major
              life change.
            </p>

            <div className="mt-12">
              <h3 className="text-4xl font-black">
                Key Takeaways of Mortgage Protection
              </h3>

              <div className="mt-8 grid gap-6">
                <InfoBlock
                  title="Financial Security For Loved Ones"
                  text="If the policyholder passes away, the death benefit can help clear the mortgage or support monthly payments."
                />
                <InfoBlock
                  title="Protect Your Home Investment"
                  text="A home is often the largest investment a family makes. Mortgage protection helps protect that investment."
                />
                <InfoBlock
                  title="Peace Of Mind"
                  text="This coverage can help your family avoid struggling with mortgage payments during an already difficult time."
                />
                <InfoBlock
                  title="Budget-Friendly Protection"
                  text="Mortgage protection is designed around home loan coverage and can be a practical way to protect your family."
                />
              </div>
            </div>
          </div>

          <QuoteForm title="Get a Personalized Quote for Mortgage Protection" />
        </div>
      </section>

      <BenefitsSection />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-lg font-black uppercase tracking-[0.25em] text-blue-700">
            Why Mortgage Protection?
          </p>

          <h2 className="mt-4 text-5xl font-black md:text-6xl">
            Your home deserves a protection plan.
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <InfoBlock
              title="Helps Pay The Mortgage"
              text="The policy benefit may help pay off the remaining mortgage or support monthly payments so your family has options."
            />
            <InfoBlock
              title="Designed For Homeowners"
              text="Mortgage protection is built around one major goal: helping loved ones stay in the home if the unexpected happens."
            />
            <InfoBlock
              title="Can Include Living Benefits"
              text="Some policies may allow access to benefits if you experience a qualifying major illness, chronic illness, or critical condition."
            />
            <InfoBlock
              title="Flexible Options"
              text="Coverage can be reviewed around your mortgage balance, family needs, age, budget, and long-term protection goals."
            />
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-5xl font-black md:text-6xl">
              What happens to the home if income stops?
            </h2>

            <p className="mt-6 text-2xl leading-10 text-slate-700">
              A mortgage payment can quickly become difficult when a household
              loses income. Mortgage protection can help create breathing room
              during a hard season.
            </p>

            <p className="mt-5 text-2xl leading-10 text-slate-700">
              The right plan can help your family avoid making rushed decisions
              about selling the home, refinancing, or falling behind on
              payments.
            </p>
          </div>

          <div>
            <h2 className="text-5xl font-black md:text-6xl">
              What’s the first step?
            </h2>

            <p className="mt-6 text-2xl leading-10 text-slate-700">
              The first step is reviewing your mortgage amount, monthly payment,
              household income, and the level of protection your family would
              need if something happened.
            </p>

            <p className="mt-5 text-2xl leading-10 text-slate-700">
              William can walk you through your options and help you compare
              coverage that fits your home and your family’s budget.
            </p>

            <a
              href="#booking"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-700 px-8 py-4 text-xl font-black text-white shadow-xl shadow-blue-700/20 hover:bg-blue-800"
            >
              Book a Meeting <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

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
        <Link
          to="/"
          onClick={() => window.scrollTo(0, 0)}
          className="flex items-center gap-3"
        >
          <img
            src={logo}
            alt="Logo"
            className="h-12 w-auto rounded-md bg-white p-1 sm:h-14"
          />
          <div className="hidden sm:block">
            <p className="text-lg font-black leading-none">
              Housley Life & Finances
            </p>
            <p className="text-sm text-slate-400">Family First Life</p>
          </div>
        </Link>

        <div className="hidden items-center gap-3 text-base font-bold text-slate-200 lg:flex">
          <Link to="/" className="rounded-full px-4 py-2 hover:bg-white/10">
            HOME
          </Link>
          <Link
            to="/life-insurance"
            className="rounded-full px-4 py-2 hover:bg-white/10"
          >
            LIFE INSURANCE
          </Link>
          <Link
            to="/final-expense"
            className="rounded-full px-4 py-2 hover:bg-white/10"
          >
            FINAL EXPENSE
          </Link>
          <Link
            to="/mortgage-protection"
            className="rounded-full px-4 py-2 hover:bg-white/10"
          >
            MORTGAGE
          </Link>
          <a href="#contact" className="rounded-full px-4 py-2 hover:bg-white/10">
            CONTACT US
          </a>
        </div>

        <a
          href="tel:8594794120"
          className="hidden rounded-full bg-white px-5 py-2.5 text-base font-bold text-slate-950 md:inline-flex"
        >
          859-479-4120
        </a>

        <button className="grid h-11 w-11 place-items-center rounded-full border border-white/10 lg:hidden">
          <Menu size={22} />
        </button>
      </nav>
    </header>
  );
}

function QuoteForm({ title }) {
  return (
    <form id="quote" className="rounded-[2rem] bg-slate-100 p-6 shadow-xl sm:p-8">
      <p className="text-lg font-black uppercase tracking-[0.25em] text-blue-700">
        Free Personalized Quote
      </p>

      <h3 className="mt-3 text-4xl font-black">{title}</h3>

      <div className="mt-6 grid gap-4">
        {[
          "First Name *",
          "Last Name *",
          "Phone *",
          "Email *",
          "Date of Birth *",
          "State *",
        ].map((placeholder) => (
          <input
            key={placeholder}
            className="rounded-2xl border border-slate-200 px-5 py-4 text-lg outline-none focus:border-blue-500"
            placeholder={placeholder}
          />
        ))}

        <button
          type="button"
          className="rounded-full bg-red-700 px-7 py-4 text-xl font-black text-white hover:bg-red-800"
        >
          Get My Quote
        </button>
      </div>

      <p className="mt-4 text-base leading-7 text-slate-500">
        This form is a preview. Connect it to Web3Forms, EmailJS, GoHighLevel,
        or a backend before launch.
      </p>
    </form>
  );
}

function InfoBlock({ title, text }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
      <h4 className="text-3xl font-black text-slate-950">{title}</h4>
      <p className="mt-4 text-xl leading-9 text-slate-700">{text}</p>
    </div>
  );
}

function BenefitsSection() {
  return (
    <section className="bg-slate-100 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-5xl font-black md:text-6xl">
          Benefits of Working With William Housley
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {benefits.map((item) => (
            <div key={item} className="rounded-3xl bg-white p-7 shadow-sm">
              <CheckCircle2 className="text-blue-700" />
              <h3 className="mt-5 text-2xl font-black">{item}</h3>
              <p className="mt-3 text-lg leading-8 text-slate-600">
                Clear guidance, multiple choices, and a simpler process for
                finding the right policy.
              </p>
            </div>
          ))}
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

        <div className="mt-14 grid gap-4 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-2xl md:grid-cols-2">
          {times.map((time) => (
            <button
              key={time}
              className="rounded-xl border border-blue-700 px-6 py-4 text-lg font-bold text-blue-700 hover:bg-blue-700 hover:text-white"
            >
              {time}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="bg-blue-700 py-20 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-5xl font-black md:text-6xl">
          Request your life insurance quote.
        </h2>

        <p className="mt-5 text-2xl leading-10 text-blue-100">
          Fill out the form below and William will contact you shortly.
        </p>

        <div className="mt-8 space-y-4 text-xl font-bold">
          <p className="flex items-center gap-3">
            <Phone size={24} /> 859-479-4120
          </p>
          <p className="flex items-center gap-3">
            <Mail size={24} /> williamhousley101@gmail.com
          </p>
          <p className="flex items-center gap-3">
            <BadgeCheck size={24} /> NPN #20254672
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#020617] px-6 py-12 text-slate-400">
      <div className="mx-auto max-w-7xl border-t border-white/10 pt-6 text-base">
        <p>Copyright © 2026 Housley Life & Finances. All rights reserved.</p>
      </div>
    </footer>
  );
}

