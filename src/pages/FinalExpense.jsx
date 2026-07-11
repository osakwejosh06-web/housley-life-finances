import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/Logo.png";
import finalExpenseImg from "../assets/services/final-expense.jpg";
import carrierLogos from "../assets/carrier-logos.png";
import {
  Phone, Mail, BadgeCheck, CalendarDays, ArrowRight, Check,
  CheckCircle2, Clock, ChevronLeft, ChevronRight, Globe2, Menu
} from "lucide-react";

const benefits = ["Wide Product Range", "Diverse Expertise", "Deep Knowledge", "Hassle-Free Experience", "Customized Service"];
const times = ["05:00 PM", "05:30 PM", "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM", "08:00 PM", "08:30 PM"];

export default function FinalExpense() {
  useEffect(() => window.scrollTo(0, 0), []);

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Header />

      <Hero
        title="Final Expense Insurance"
        subtitle="Taking steps towards a secure tomorrow for your family"
        image={finalExpenseImg}
        bullets={[
          "No Health Exam Required",
          "Fixed Monthly Rates That Don’t Increase",
          "Consistent Benefits That Never Decrease",
          "Coverage Up To $50,000",
        ]}
      />

      <CarrierLogos />

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_.85fr]">
          <div>
            <p className="text-lg font-black uppercase tracking-[0.25em] text-blue-700">Final Expense Explained</p>
            <h2 className="mt-4 text-5xl font-black leading-tight md:text-6xl">
              Simple coverage designed to help your family handle end-of-life expenses.
            </h2>

            <p className="mt-8 text-2xl leading-10 text-slate-700">
              Final expense insurance is usually a smaller whole life insurance policy designed to help cover expenses that often come when someone passes away. It can help with funeral costs, burial costs, medical bills, nursing home bills, outstanding debts, and other final expenses.
            </p>

            <p className="mt-6 text-2xl leading-10 text-slate-700">
              These policies are often easier to qualify for than larger traditional life insurance policies. Coverage amounts commonly range from a few thousand dollars up to around $50,000 depending on the policy and the applicant.
            </p>

            <div className="mt-12">
              <h3 className="text-4xl font-black">Key Takeaways of Final Expense Insurance</h3>

              <div className="mt-8 grid gap-6">
                <InfoBlock title="What Type Of Policy Is Used?" text="Final expense insurance is often a small whole life insurance policy that is easier to qualify for and designed for end-of-life expenses." />
                <InfoBlock title="Death Benefit" text="The death benefit can be used by beneficiaries for funeral services, cremation, medical bills, nursing home bills, flowers, obituaries, debts, or any other need." />
                <InfoBlock title="Policy Amounts" text="Coverage amounts are usually smaller than traditional life insurance and may commonly range between $2,000 and $50,000." />
                <InfoBlock title="Average Funeral Costs" text="Funeral costs can create a major financial burden for families, which is why many people use final expense insurance to help reduce that pressure." />
              </div>
            </div>
          </div>

          <QuoteForm title="Get a Personalized Quote for Final Expense Insurance" />
        </div>
      </section>

      <BenefitsSection />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-lg font-black uppercase tracking-[0.25em] text-blue-700">Choosing the Right Policy</p>
          <h2 className="mt-4 text-5xl font-black md:text-6xl">How do you pick the right final expense insurance?</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <InfoBlock title="Know Your Wishes" text="Think through the funeral arrangements, ceremonies, medical bills, burial or cremation costs, and debts you want your coverage to help with." />
            <InfoBlock title="The Details Matter" text="Every company has different policy rules, waiting periods, and conditions. A good advisor helps explain the details clearly." />
            <InfoBlock title="Use a Licensed Advisor" text="A licensed advisor can help you compare options and understand which policy is best for your health, age, budget, and goals." />
            <InfoBlock title="Choose a Strong Company" text="Your policy is only as reliable as the company behind it. Working with reputable carriers matters." />
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-lg font-black uppercase tracking-[0.25em] text-blue-700">How Can It Help?</p>
          <h2 className="mt-4 text-5xl font-black md:text-6xl">Final expense insurance helps protect your loved ones from surprise costs.</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <InfoBlock title="Out-of-Pocket Medical Bills" text="Even with Medicare or private insurance, families can still face medical bills and end-of-life care expenses." />
            <InfoBlock title="Legal and Accounting Costs" text="Probate, legal paperwork, and accounting costs can surprise families after a loved one passes away." />
            <InfoBlock title="Funeral and Burial Expenses" text="Funeral and burial costs can be one of the largest immediate expenses a family faces." />
          </div>
        </div>
      </section>

      <BookingSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

function Hero({ title, subtitle, image, bullets }) {
  return (
    <section className="relative min-h-[760px] overflow-hidden text-white">
      <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-black/55" />
      <div className="relative mx-auto flex min-h-[760px] max-w-7xl flex-col justify-center px-6 py-24">
        <h1 className="text-center text-5xl font-black uppercase tracking-[0.15em] md:text-7xl">{title}</h1>
        <p className="mt-8 text-center text-2xl font-semibold uppercase tracking-[0.12em] md:text-3xl">{subtitle}</p>

        <div className="mt-16 space-y-8">
          {bullets.map((item) => (
            <div key={item} className="flex items-center gap-4 text-3xl font-black uppercase md:text-4xl">
              <Check className="h-10 w-10 shrink-0 text-white" strokeWidth={5} />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <a href="#quote" className="mt-12 inline-flex w-fit rounded-full bg-red-700 px-14 py-5 text-2xl font-black uppercase tracking-widest text-white shadow-xl hover:bg-red-800">
          Get Started
        </a>
      </div>
    </section>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#020617]/95 text-white backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" onClick={() => window.scrollTo(0, 0)} className="flex items-center gap-3">
          <img src={logo} alt="Logo" className="h-12 w-auto rounded-md bg-white p-1 sm:h-14" />
          <div className="hidden sm:block">
            <p className="text-lg font-black leading-none">Housley Life & Finances</p>
            <p className="text-sm text-slate-400">Family First Life</p>
          </div>
        </Link>

        <div className="hidden items-center gap-3 text-base font-bold text-slate-200 lg:flex">
          <Link to="/" className="rounded-full px-4 py-2 hover:bg-white/10">HOME</Link>
          <Link to="/life-insurance" className="rounded-full px-4 py-2 hover:bg-white/10">LIFE INSURANCE</Link>
          <Link to="/final-expense" className="rounded-full px-4 py-2 hover:bg-white/10">FINAL EXPENSE</Link>
          <Link to="/mortgage-protection" className="rounded-full px-4 py-2 hover:bg-white/10">MORTGAGE</Link>
          <a href="#contact" className="rounded-full px-4 py-2 hover:bg-white/10">CONTACT US</a>
        </div>

        <a href="tel:8594794120" className="hidden rounded-full bg-white px-5 py-2.5 text-base font-bold text-slate-950 md:inline-flex">859-479-4120</a>
        <button className="grid h-11 w-11 place-items-center rounded-full border border-white/10 lg:hidden"><Menu size={22} /></button>
      </nav>
    </header>
  );
}

function CarrierLogos() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <img src={carrierLogos} alt="Insurance carrier logos" className="mx-auto w-full max-w-6xl object-contain" />
      </div>
    </section>
  );
}

function QuoteForm({ title }) {
  return (
    <form id="quote" className="rounded-[2rem] bg-slate-100 p-6 shadow-xl sm:p-8">
      <p className="text-lg font-black uppercase tracking-[0.25em] text-blue-700">Free Personalized Quote</p>
      <h3 className="mt-3 text-4xl font-black">{title}</h3>
      <div className="mt-6 grid gap-4">
        {["First Name *", "Last Name *", "Phone *", "Email *", "Date of Birth *", "State *"].map((p) => (
          <input key={p} className="rounded-2xl border border-slate-200 px-5 py-4 text-lg outline-none focus:border-blue-500" placeholder={p} />
        ))}
        <button type="button" className="rounded-full bg-red-700 px-7 py-4 text-xl font-black text-white hover:bg-red-800">Get My Quote</button>
      </div>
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
        <h2 className="text-5xl font-black md:text-6xl">Benefits of Working With William Housley</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {benefits.map((item) => (
            <div key={item} className="rounded-3xl bg-white p-7 shadow-sm">
              <CheckCircle2 className="text-blue-700" />
              <h3 className="mt-5 text-2xl font-black">{item}</h3>
              <p className="mt-3 text-lg leading-8 text-slate-600">Clear guidance, multiple choices, and a simpler process for finding the right policy.</p>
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
          <p className="text-lg font-black uppercase tracking-[0.25em] text-blue-700">Schedule a Meeting</p>
          <h2 className="mt-3 text-5xl font-black text-blue-800 md:text-6xl">Ready to plan for your family’s future?</h2>
          <p className="mt-5 text-2xl font-semibold text-slate-600">Book a meeting below to discover your options.</p>
        </div>
        <div className="mt-14 grid gap-4 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-2xl md:grid-cols-2">
          {times.map((time) => <button key={time} className="rounded-xl border border-blue-700 px-6 py-4 text-lg font-bold text-blue-700 hover:bg-blue-700 hover:text-white">{time}</button>)}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="bg-blue-700 py-20 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-5xl font-black md:text-6xl">Request your life insurance quote.</h2>
        <p className="mt-5 text-2xl leading-10 text-blue-100">Fill out the form below and William will contact you shortly.</p>
        <div className="mt-8 space-y-4 text-xl font-bold">
          <p className="flex items-center gap-3"><Phone size={24} /> 859-479-4120</p>
          <p className="flex items-center gap-3"><Mail size={24} /> williamhousley101@gmail.com</p>
          <p className="flex items-center gap-3"><BadgeCheck size={24} /> NPN #20254672</p>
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


