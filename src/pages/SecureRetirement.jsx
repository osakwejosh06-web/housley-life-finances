import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/Logo.png";
import heroImg from "../assets/services/secure-retirement.jpg";
import carrierLogos from "../assets/carrier-logos.png";
import { Phone, Mail, BadgeCheck, ArrowRight, Check, CheckCircle2, Menu } from "lucide-react";

const benefits = ["Wide Product Range", "Diverse Expertise", "Deep Knowledge", "Hassle-Free Experience", "Customized Service"];

export default function SecureRetirement() {
  useEffect(() => window.scrollTo(0, 0), []);

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <Header />

      <Hero
        title="Secure Retirement Account"
        subtitle="Taking steps towards a secure tomorrow for your family"
        image={heroImg}
        bullets={[
          "Participate In The Upside Of The Market",
          "Transfer Bonuses On Your Entire Account",
          "Lifetime Income",
          "Protection From The Downside Of The Market",
          "No Caps And No Fees",
        ]}
      />

      <CarrierLogos />

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_.85fr]">
          <div>
            <p className="text-lg font-black uppercase tracking-[0.25em] text-blue-700">Secure Retirement Explained</p>
            <h2 className="mt-4 text-5xl font-black leading-tight md:text-6xl">
              Retirement protection built to reduce market-loss stress.
            </h2>
            <p className="mt-8 text-2xl leading-10 text-slate-700">
              Secure Retirement Accounts are designed to help eliminate market losses while still allowing you to participate in upside potential. They can help create guaranteed income, tax-deferred growth, principal protection, and legacy options.
            </p>

            <div className="mt-12">
              <h3 className="text-4xl font-black">Six Reasons To Consider a Secure Retirement Account</h3>
              <div className="mt-8 grid gap-6">
                <InfoBlock title="Accumulate For Retirement" text="Potential to earn interest based on changes in an external index with several index options." />
                <InfoBlock title="Protect Your Principal" text="Your principal is not directly exposed to market losses because you are not buying stocks or shares of an index." />
                <InfoBlock title="Grow Tax-Deferred" text="Interest can accumulate without taxes until funds are withdrawn, helping support compound growth." />
                <InfoBlock title="Get Flexibility" text="Some accounts offer riders, crediting methods, and flexible income options." />
                <InfoBlock title="Receive Guaranteed Income" text="A secure retirement account may provide reliable income for a set period or for life." />
                <InfoBlock title="Leave A Legacy" text="Some accounts can provide a death benefit for loved ones if structured properly." />
              </div>
            </div>
          </div>

          <QuoteForm title="Get a Personalized Quote for An Annuity" />
        </div>
      </section>

      <BenefitsSection />

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-5xl font-black md:text-6xl">How Do Secure Retirement Accounts Work?</h2>
          <p className="mt-6 text-2xl leading-10 text-slate-700">
            These accounts generally have two phases: the accumulation phase and the distribution phase.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <InfoBlock title="Accumulation Phase" text="You contribute funds, either as a lump sum or through regular contributions, and the account may grow tax-deferred over time." />
            <InfoBlock title="Distribution Phase" text="You choose how to receive income, such as fixed payments, lifetime income, or other payout options depending on the product." />
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-5xl font-black md:text-6xl">Key Elements of a Secure Retirement Account</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <InfoBlock title="Death Benefit" text="The amount beneficiaries may receive if the account owner passes away." />
            <InfoBlock title="Bonuses" text="Some accounts may offer transfer bonuses that immediately increase account value." />
            <InfoBlock title="Fees" text="Some accounts may include no-fee options, depending on the carrier and product." />
            <InfoBlock title="Market Risk Protection" text="The account may participate when markets rise but avoid direct market-loss exposure." />
            <InfoBlock title="Riders" text="Optional or built-in riders may support lifetime income, long-term care, or other needs." />
            <InfoBlock title="Account Types" text="Options may include multi-year guaranteed accounts, traditional fixed accounts, or fixed indexed accounts." />
          </div>
        </div>
      </section>

      <BookingSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

/* Same helper components as TaxFreeRetirement */
function Header(){return <header className="sticky top-0 z-50 border-b border-white/10 bg-[#020617]/95 text-white backdrop-blur-xl"><nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6"><Link to="/" onClick={()=>window.scrollTo(0,0)} className="flex items-center gap-3"><img src={logo} alt="Logo" className="h-12 w-auto rounded-md bg-white p-1 sm:h-14"/><div className="hidden sm:block"><p className="text-lg font-black leading-none">Housley Life & Finances</p><p className="text-sm text-slate-400">Family First Life</p></div></Link><Link to="/" className="rounded-full bg-white px-5 py-2.5 text-base font-bold text-slate-950">HOME</Link><button className="grid h-11 w-11 place-items-center rounded-full border border-white/10 lg:hidden"><Menu size={22}/></button></nav></header>}
function Hero({title,subtitle,image,bullets}){return <section className="relative min-h-[760px] overflow-hidden text-white"><img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover"/><div className="absolute inset-0 bg-black/55"/><div className="relative mx-auto flex min-h-[760px] max-w-7xl flex-col justify-center px-6 py-24"><h1 className="text-center text-5xl font-black uppercase tracking-[0.15em] md:text-7xl">{title}</h1><p className="mt-8 text-center text-2xl font-semibold uppercase tracking-[0.12em] md:text-3xl">{subtitle}</p><div className="mt-16 space-y-8">{bullets.map((item)=><div key={item} className="flex items-center gap-4 text-3xl font-black uppercase md:text-4xl"><Check className="h-10 w-10 shrink-0 text-white" strokeWidth={5}/><span>{item}</span></div>)}</div><a href="#quote" className="mt-12 inline-flex w-fit rounded-full bg-red-700 px-14 py-5 text-2xl font-black uppercase tracking-widest text-white shadow-xl hover:bg-red-800">Get Started</a></div></section>}
function CarrierLogos(){return <section className="bg-white py-20"><div className="mx-auto max-w-7xl px-6 text-center"><img src={carrierLogos} alt="Insurance carrier logos" className="mx-auto w-full max-w-6xl object-contain"/></div></section>}
function QuoteForm({title}){return <form id="quote" className="rounded-[2rem] bg-slate-100 p-6 shadow-xl sm:p-8"><p className="text-lg font-black uppercase tracking-[0.25em] text-blue-700">Free Personalized Quote</p><h3 className="mt-3 text-4xl font-black">{title}</h3><div className="mt-6 grid gap-4">{["First Name *","Last Name *","Phone *","Email *","Date of Birth *","State *"].map((placeholder)=><input key={placeholder} className="rounded-2xl border border-slate-200 px-5 py-4 text-lg outline-none focus:border-blue-500" placeholder={placeholder}/>) }<button type="button" className="rounded-full bg-red-700 px-7 py-4 text-xl font-black text-white hover:bg-red-800">Get My Quote</button></div></form>}
function InfoBlock({title,text}){return <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"><h4 className="text-3xl font-black text-slate-950">{title}</h4><p className="mt-4 text-xl leading-9 text-slate-700">{text}</p></div>}
function BenefitsSection(){return <section className="bg-slate-100 py-20"><div className="mx-auto max-w-7xl px-6"><h2 className="text-5xl font-black md:text-6xl">Benefits of Working With William Housley</h2><div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">{benefits.map((item)=><div key={item} className="rounded-3xl bg-white p-7 shadow-sm"><CheckCircle2 className="text-blue-700"/><h3 className="mt-5 text-2xl font-black">{item}</h3><p className="mt-3 text-lg leading-8 text-slate-600">Clear guidance, multiple choices, and a simpler process for finding the right policy.</p></div>)}</div></div></section>}
function BookingSection(){return <section id="booking" className="bg-white py-24 text-slate-950"><div className="mx-auto max-w-7xl px-6 text-center"><p className="text-lg font-black uppercase tracking-[0.25em] text-blue-700">Schedule a Meeting</p><h2 className="mt-3 text-5xl font-black text-blue-800 md:text-6xl">Ready to plan for your family’s future?</h2><p className="mt-5 text-2xl font-semibold text-slate-600">Book a meeting below to discover your options.</p></div></section>}
function ContactSection(){return <section id="contact" className="bg-blue-700 py-20 text-white"><div className="mx-auto max-w-7xl px-6"><h2 className="text-5xl font-black md:text-6xl">Request your life insurance quote.</h2><p className="mt-5 text-2xl leading-10 text-blue-100">Fill out the form below and William will contact you shortly.</p><div className="mt-8 space-y-4 text-xl font-bold"><p className="flex items-center gap-3"><Phone size={24}/> 859-479-4120</p><p className="flex items-center gap-3"><Mail size={24}/> williamhousley101@gmail.com</p><p className="flex items-center gap-3"><BadgeCheck size={24}/> NPN #20254672</p></div></div></section>}
function Footer(){return <footer className="bg-[#020617] px-6 py-12 text-slate-400"><div className="mx-auto max-w-7xl border-t border-white/10 pt-6 text-base"><p>Copyright © 2026 Housley Life & Finances. All rights reserved.</p></div></footer>}