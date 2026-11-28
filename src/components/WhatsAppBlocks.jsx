"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ChevronRight, Send, Smartphone, Sparkles, Users } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { PhoneMockup, WaLogo, featureIcons } from "@/components/WhatsAppSection";
import { whatsapp as wa } from "@/data/site";
import WhatsProLogo from "@/components/WhatsProLogo";

const ext = { target: "_blank", rel: "noopener" };

/* ───────── shared bits ───────── */
export function ProductBadge() {
  return (
    <a
      href={wa.url}
      {...ext}
      className="group inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] py-2 pl-2 pr-4 transition hover:border-wa-500/50"
    >
      <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-lg shadow-wa-500/30">
        <span className="wa-ring absolute inset-0 rounded-xl border-2 border-wa-400" aria-hidden="true" />
        <WhatsProLogo className="h-8 w-auto" priority />
      </span>
      <span>
        <span className="block text-base font-extrabold leading-none tracking-tight">{wa.name}</span>
        <span className="mt-1 block text-[11px] text-white/55">{wa.tagline}</span>
      </span>
      <ArrowUpRight className="h-4 w-4 text-white/40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-wa-400" />
    </a>
  );
}

export function WaEyebrow({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-wa-500/40 bg-wa-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-wa-300">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-wa-400" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-wa-400" />
      </span>
      {children}
    </span>
  );
}

export function Highlight({ children }) {
  return (
    <span className="relative inline-block bg-gradient-to-r from-wa-300 via-wa-500 to-wa-300 bg-clip-text text-transparent">
      {children}
      <svg className="absolute -bottom-2 left-0 h-3 w-full text-wa-500" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
        <path d="M2 9 C 50 2, 150 2, 198 8" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" className="animate-draw" pathLength="1" />
      </svg>
    </span>
  );
}

function DarkBackdrop() {
  return (
    <>
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <div className="animate-drift absolute -left-32 top-10 h-[30rem] w-[30rem] rounded-full bg-wa-500/20 blur-3xl" aria-hidden="true" />
      <div className="animate-drift-slow absolute -right-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-wa-700/30 blur-3xl" aria-hidden="true" />
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-500/10 blur-3xl" aria-hidden="true" />
    </>
  );
}

const strip = ["Team inbox", "Bulk campaigns", "Templates", "Chatbots", "Flows", "Developer API", "Analytics"];

/* ───────── FULL PAGE: hero ───────── */
export function WhatsAppHero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <DarkBackdrop />
      <div className="container-x relative grid items-center gap-16 py-16 lg:grid-cols-[1.1fr_1fr] lg:py-24">
        <div>
          <nav aria-label="Breadcrumb" className="page-enter mb-8 flex flex-wrap items-center gap-1 text-sm text-white/55">
            <Link href="/" className="hover:text-wa-300">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/services" className="hover:text-wa-300">IT Services</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-wa-300">WhatsApp Business API</span>
          </nav>
          <Reveal><ProductBadge /></Reveal>
          <Reveal delay={100} className="mt-7"><WaEyebrow>{wa.eyebrow}</WaEyebrow></Reveal>
          <Reveal delay={150}>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              {wa.title} <Highlight>{wa.highlight}</Highlight>
            </h1>
          </Reveal>
          <Reveal delay={250}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">{wa.text}</p>
          </Reveal>
          <Reveal delay={350} className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href={wa.register} {...ext} className="btn bg-wa-500 px-8 py-4 text-base text-white shadow-lg shadow-wa-500/30 hover:-translate-y-0.5 hover:bg-wa-400 hover:shadow-wa-500/50">
              Start your free trial <ArrowRight className="h-5 w-5" />
            </a>
            <a href="#whatsapp-pricing" className="btn-ghost px-8 py-4 text-base hover:border-wa-500 hover:text-wa-300">See pricing</a>
          </Reveal>
          <Reveal delay={400}>
            <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/55">
              <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-wa-400" /> No credit card required</span>
              <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-wa-400" /> Green-tick ready</span>
              <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-wa-400" /> No ban risk</span>
              <span>
                Already a customer? <a href={wa.login} {...ext} className="font-semibold text-wa-300 hover:underline">Log in</a>
              </span>
            </p>
          </Reveal>
        </div>
        <Reveal delay={300} variant="zoom" className="py-6"><PhoneMockup /></Reveal>
      </div>
      <div className="relative border-t border-white/10 bg-white/[0.02]">
        <div className="container-x flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-5 text-sm font-medium text-white/55">
          {strip.map((t) => (
            <span key={t} className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-wa-500" /> {t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── FULL PAGE: features ───────── */
export function WhatsAppFeatures() {
  return (
    <section id="features" className="section relative scroll-mt-24 overflow-hidden bg-white">
      <div className="absolute left-1/2 top-0 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-wa-500/10 blur-3xl" aria-hidden="true" />
      <div className="container-x relative">
        <SectionHeading eyebrow="WhatsPro Features" title="Everything in" highlight="one place." text="Every feature of the WhatsApp Cloud API, in one simple dashboard." />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {wa.features.map((f, i) => {
            const I = featureIcons[f.icon];
            const official = f.icon === "shield";
            return (
              <Reveal key={f.title} delay={(i % 3) * 90}>
                <div
                  data-spotlight
                  className={`group relative h-full overflow-hidden rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5 ${
                    official
                      ? "bg-gradient-to-br from-wa-700 to-wa-900 text-white shadow-xl shadow-wa-900/25"
                      : "border border-navy-900/8 bg-white hover:border-wa-500/40 hover:shadow-2xl hover:shadow-wa-900/10"
                  }`}
                >
                  <span className={`absolute right-6 top-5 text-5xl font-extrabold tabular-nums transition-colors ${official ? "text-white/10" : "text-navy-900/[0.05] group-hover:text-wa-500/15"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={`icon-pop relative flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 ${official ? "bg-white/15 text-white" : "bg-wa-50 text-wa-700 group-hover:bg-wa-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-wa-500/30"}`}>
                    <I className="h-7 w-7" />
                  </span>
                  <h3 className="relative mt-6 text-lg font-bold">{f.title}</h3>
                  <p className={`relative mt-2.5 text-sm leading-relaxed ${official ? "text-white/75" : "text-navy-900/60"}`}>{f.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────── FULL PAGE: get-started steps ───────── */
const steps = [
  { icon: Users, title: "Create your account", text: "Sign up for WhatsPro in a minute — no credit card required to start your free trial." },
  { icon: Smartphone, title: "Connect your number", text: "Connect your WhatsApp Business number through Meta's official Cloud API in minutes." },
  { icon: Send, title: "Start talking to customers", text: "Reply from the team inbox, launch campaigns, and let chatbots and flows work 24/7." },
];

export function WhatsAppSteps() {
  return (
    <section className="section relative overflow-hidden bg-navy-950 text-white">
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-wa-500/15 blur-3xl" aria-hidden="true" />
      <div className="container-x relative">
        <SectionHeading dark eyebrow="Get Started" title="Live on WhatsApp in" highlight="3 simple steps." />
        <div className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-6">
          <div className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-wa-500/50 to-transparent md:block" aria-hidden="true" />
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 120} variant="flip" className="relative text-center">
              <span className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full border-4 border-navy-950 bg-gradient-to-br from-wa-400 to-wa-700 shadow-xl shadow-wa-500/25">
                <s.icon className="h-8 w-8" />
                <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-brand-500 text-xs font-extrabold text-navy-900">{i + 1}</span>
              </span>
              <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-white/60">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── FULL PAGE: CTA + product links ───────── */
export function WhatsAppCTA() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container-x">
        <Reveal variant="zoom">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-wa-600 via-wa-700 to-wa-900 px-6 py-14 text-center text-white shadow-2xl shadow-wa-900/30 sm:px-12 sm:py-16">
            <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
            <WaLogo className="absolute -bottom-10 -left-10 h-56 w-56 text-white/[0.06]" />
            <WaLogo className="absolute -right-8 -top-8 h-40 w-40 text-white/[0.06]" />
            <div className="relative">
              <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-xl"><WhatsProLogo className="h-14 w-auto" /></span>
              <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">{wa.cta.title}</h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">{wa.cta.text}</p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a href={wa.register} {...ext} className="btn bg-white px-8 py-4 text-base text-wa-800 shadow-xl hover:-translate-y-0.5 hover:bg-brand-500 hover:text-navy-900">
                  {wa.cta.button} <ArrowRight className="h-5 w-5" />
                </a>
                <a href={wa.login} {...ext} className="btn border border-white/30 px-8 py-4 text-base text-white hover:border-white hover:bg-white/10">Log in</a>
              </div>
            </div>
          </div>
        </Reveal>
        <nav aria-label="WhatsPro links" className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-navy-900/55">
          {wa.links.map((l) => (
            <a key={l.href} href={l.href} {...ext} className="hover:text-wa-700">{l.label}</a>
          ))}
        </nav>
        <p className="mt-3 text-center text-xs text-navy-900/40">{wa.name} is a product of digi1xprt. {wa.trademark}</p>
      </div>
    </section>
  );
}

