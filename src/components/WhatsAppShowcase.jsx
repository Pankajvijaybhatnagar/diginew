"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Check, Clock, Layers, Sparkles, Wallet } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { Highlight, ProductBadge, WaEyebrow } from "@/components/WhatsAppBlocks";
import { PhoneMockup, WaLogo, featureIcons } from "@/components/WhatsAppSection";
import { whatsapp as wa } from "@/data/site";

const ext = { target: "_blank", rel: "noopener" };
const tabs = wa.features.slice(0, 5); // inbox, campaigns, templates, chatbot, flows
const orbit = ["inbox", "campaigns", "bot", "flows", "api", "qr", "analytics", "shield"];

const quickStats = [
  { icon: Layers, value: "9+", label: "Powerful features" },
  { icon: BadgeCheck, value: "Official", label: "Meta Cloud API" },
  { icon: Clock, value: "24/7", label: "Auto replies & bots" },
  { icon: Wallet, value: `₹${wa.plans[0].price.INR}`, label: "Plans from / month" },
];

/* Icons orbiting behind the phone */
function Orbit() {
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 sm:block" aria-hidden="true">
      <div className="absolute inset-0 rounded-full border border-dashed border-wa-500/25" />
      <div className="absolute inset-16 rounded-full border border-white/5" />
      <div className="wa-orbit absolute inset-0">
        {orbit.map((k, i) => {
          const I = featureIcons[k];
          const angle = (i / orbit.length) * 2 * Math.PI;
          return (
            <span
              key={k}
              className="absolute"
              style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%`, transform: "translate(-50%, -50%)" }}
            >
              <span className="wa-counter flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-navy-900/90 text-wa-400 shadow-lg shadow-black/30 backdrop-blur">
                <I className="h-5 w-5" />
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

/* Auto-rotating, clickable feature tabs */
function FeatureTabs() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % tabs.length), 4500);
    return () => clearTimeout(id);
  }, [active, paused]);

  return (
    <div className="mt-8 space-y-2" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {tabs.map((f, i) => {
        const I = featureIcons[f.icon];
        const on = i === active;
        return (
          <button
            key={f.title}
            type="button"
            onClick={() => setActive(i)}
            aria-expanded={on}
            className={`relative w-full overflow-hidden rounded-2xl border text-left transition-all duration-300 ${
              on ? "border-wa-500/50 bg-white/[0.08] shadow-lg shadow-wa-900/30" : "border-white/5 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.05]"
            }`}
          >
            <span className="flex items-center gap-4 p-4">
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                  on ? "bg-gradient-to-br from-wa-400 to-wa-700 text-white shadow-lg shadow-wa-500/30" : "bg-white/5 text-wa-400"
                }`}
              >
                <I className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block font-semibold ${on ? "text-white" : "text-white/75"}`}>{f.title}</span>
                <span
                  className={`grid text-sm leading-relaxed text-white/60 transition-all duration-500 ${
                    on ? "mt-1 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <span className="overflow-hidden">{f.text}</span>
                </span>
              </span>
              <ArrowRight className={`h-4 w-4 shrink-0 transition-all ${on ? "translate-x-0 text-wa-400" : "-translate-x-1 text-white/20"}`} />
            </span>
            {on && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-white/5">
                <span key={`${active}-${paused}`} className={`block h-full bg-gradient-to-r from-wa-400 to-brand-500 ${paused ? "" : "wa-progress"}`} />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default function WhatsAppShowcase() {
  return (
    <section id="whatsapp" aria-labelledby="whatsapp-title" className="section relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-wa-50/80 via-white to-white">
      {/* soft background mesh */}
      <div className="absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-wa-500/15 blur-3xl" aria-hidden="true" />
      <div className="absolute -right-40 top-60 h-[26rem] w-[26rem] rounded-full bg-brand-500/10 blur-3xl" aria-hidden="true" />
      <WaLogo className="absolute -right-24 top-10 h-[22rem] w-[22rem] rotate-12 text-wa-500/[0.05]" />

      <div className="container-x relative">
        <SectionHeading
          eyebrow="Our Product"
          title="Meet WhatsPro —"
          highlight="built by digi1xprt."
          text="Our own WhatsApp Business platform on Meta's official Cloud API. Sell, support and automate — all from one dashboard."
        />

        {/* ── showcase card ── */}
        <Reveal variant="zoom" className="mt-14">
          <div className="wa-border-glow relative overflow-hidden rounded-[2.5rem] text-white shadow-2xl shadow-wa-900/30">
            <div className="grid-bg absolute inset-0" aria-hidden="true" />
            <div className="animate-drift absolute -left-32 -top-20 h-[28rem] w-[28rem] rounded-full bg-wa-500/20 blur-3xl" aria-hidden="true" />
            <div className="animate-drift-slow absolute -bottom-32 right-0 h-[26rem] w-[26rem] rounded-full bg-wa-700/30 blur-3xl" aria-hidden="true" />

            <div className="relative grid items-center gap-14 p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:p-14">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <ProductBadge />
                  <WaEyebrow>Official Cloud API</WaEyebrow>
                </div>
                <h2 id="whatsapp-title" className="mt-7 text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
                  {wa.title} <Highlight>{wa.highlight}</Highlight>
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">{wa.text}</p>

                <FeatureTabs />

                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <Link
                    href="/whatsapp-business-api"
                    className="btn bg-wa-500 px-8 py-4 text-base text-white shadow-lg shadow-wa-500/30 hover:-translate-y-0.5 hover:bg-wa-400 hover:shadow-wa-500/50"
                  >
                    Explore WhatsPro <ArrowRight className="h-5 w-5" />
                  </Link>
                  <a href={wa.register} {...ext} className="btn-ghost px-8 py-4 text-base hover:border-wa-500 hover:text-wa-300">
                    Start free trial
                  </a>
                </div>
                <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-white/55">
                  <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-wa-400" /> No credit card required</span>
                  <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-wa-400" /> Green-tick ready</span>
                </p>
              </div>

              <div className="relative py-10 sm:py-16">
                <Orbit />
                <PhoneMockup />
              </div>
            </div>

            {/* stats strip */}
            <div className="relative grid grid-cols-2 border-t border-white/10 bg-white/[0.03] lg:grid-cols-4">
              {quickStats.map((s, i) => (
                <div
                  key={s.label}
                  className={`flex items-center gap-4 p-6 sm:px-10 ${i % 2 ? "border-l border-white/10" : ""} ${i > 1 ? "border-t border-white/10 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-wa-500/15 text-wa-400">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xl font-extrabold sm:text-2xl">{s.value}</span>
                    <span className="block text-xs text-white/55 sm:text-sm">{s.label}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* ── plans teaser ── */}
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {wa.plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 100}>
              <Link
                href="/whatsapp-business-api#whatsapp-pricing"
                className={`group relative flex items-center justify-between gap-4 overflow-hidden rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                  p.popular
                    ? "border-wa-500/40 bg-gradient-to-br from-wa-600 to-wa-800 text-white shadow-xl shadow-wa-900/20"
                    : "border-navy-900/10 bg-white hover:border-wa-500/40 hover:shadow-xl hover:shadow-wa-900/10"
                }`}
              >
                <span>
                  <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
                    {p.name}
                    {p.popular && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-brand-500 px-2 py-0.5 text-[10px] text-navy-900">
                        <Sparkles className="h-3 w-3" /> Best for teams
                      </span>
                    )}
                  </span>
                  <span className={`mt-1 block text-xs ${p.popular ? "text-white/70" : "text-navy-900/55"}`}>{p.description}</span>
                </span>
                <span className="shrink-0 text-right">
                  <span className="block text-2xl font-extrabold">₹{p.price.INR.toLocaleString("en-IN")}</span>
                  <span className={`block text-xs ${p.popular ? "text-white/70" : "text-navy-900/50"}`}>${p.price.USD} · per month</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>

      {/* ── feature marquee ── */}
      <div className="relative mt-14 overflow-hidden">
        <div className="flex w-max animate-marquee gap-4">
          {[...wa.features, ...wa.features].map((f, i) => {
            const I = featureIcons[f.icon];
            return (
              <span
                key={i}
                aria-hidden={i >= wa.features.length}
                className="inline-flex items-center gap-2.5 rounded-full border border-wa-500/20 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900/75 shadow-sm"
              >
                <I className="h-4 w-4 text-wa-600" /> {f.title}
              </span>
            );
          })}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent" />
      </div>
    </section>
  );
}
