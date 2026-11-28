"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight, ArrowUpRight, BarChart3, Bot, Check, CheckCheck, Code2, FileText, Inbox, Infinity as InfinityIcon,
  Megaphone, MessageCircle, Phone, QrCode, Send, ShieldCheck, Smartphone, Sparkles, Users, Video, Workflow, X, Contact,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { whatsapp as wa } from "@/data/site";

export const featureIcons = {
  inbox: Inbox, campaigns: Megaphone, templates: FileText, bot: Bot, flows: Workflow,
  api: Code2, qr: QrCode, analytics: BarChart3, shield: ShieldCheck,
};

/* WhatsApp glyph */
export function WaLogo({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.43 9.43 0 0 1-4.81-1.32l-.35-.2-3.58.94.96-3.49-.23-.36a9.42 9.42 0 0 1-1.44-5.03c0-5.21 4.24-9.45 9.46-9.45 2.53 0 4.9.99 6.69 2.77a9.4 9.4 0 0 1 2.77 6.69c0 5.21-4.24 9.45-9.46 9.45zm8.05-17.5A11.32 11.32 0 0 0 12.05.67C5.78.67.68 5.77.68 12.04c0 2 .52 3.96 1.52 5.68L.58 23.67l6.08-1.6a11.36 11.36 0 0 0 5.39 1.37h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.89-3.33-8.04z" />
    </svg>
  );
}

/* ───────── animated phone conversation ───────── */
const script = [
  { from: "in", text: "Hi! Is the blue sneaker available in size 9? 👟" },
  { from: "out", text: "Hi Rahul 👋 Yes, it's in stock! How would you like to continue?", buttons: ["View catalogue", "Talk to an agent"], bot: true },
  { from: "in", text: "Talk to an agent" },
  { from: "typing" },
  { from: "out", text: "Hi, this is the digi1xprt sales team 😊 Your order link is ready — 10% off today!", buttons: ["Pay now"] },
  { from: "in", text: "Done! Thank you 🙌" },
];

export function PhoneMockup() {
  const [step, setStep] = useState(1);

  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s >= script.length + 2 ? 1 : s + 1)), 1700);
    return () => clearInterval(id);
  }, []);

  // hide the typing indicator once the agent reply has arrived
  const visible = script.slice(0, Math.min(step, script.length)).filter((m, i, arr) => !(m.from === "typing" && i < arr.length - 1));

  return (
    <div className="relative mx-auto w-full max-w-[20rem]">
      {/* glow */}
      <div className="absolute inset-0 -z-10 scale-110 rounded-[3rem] bg-wa-500/30 blur-3xl" aria-hidden="true" />

      <div className="rounded-[2.75rem] border border-white/15 bg-navy-950 p-2.5 shadow-2xl shadow-black/50">
        <div className="relative overflow-hidden rounded-[2.25rem]">
          {/* notch */}
          <div className="absolute left-1/2 top-2 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-navy-950" aria-hidden="true" />
          {/* header */}
          <div className="relative z-10 flex items-center gap-3 bg-wa-900 px-4 pb-3 pt-9 text-white shadow-md shadow-black/20">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-500 text-xs font-extrabold text-navy-900">
              d1
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-1 text-sm font-semibold">
                digi1xprt
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-wa-400" fill="currentColor" aria-label="Verified">
                  <path d="M12 1l2.6 2.2 3.4-.4.9 3.3 3 1.7-1.2 3.2 1.2 3.2-3 1.7-.9 3.3-3.4-.4L12 23l-2.6-2.2-3.4.4-.9-3.3-3-1.7L3.3 13 2.1 9.8l3-1.7.9-3.3 3.4.4z" />
                  <path d="M10.5 15.5l-3-3 1.4-1.4 1.6 1.6 4.6-4.6 1.4 1.4z" fill="#075e54" />
                </svg>
              </span>
              <span className="block text-[11px] text-white/70">online</span>
            </span>
            <Video className="h-4 w-4 text-white/80" />
            <Phone className="h-4 w-4 text-white/80" />
          </div>

          {/* chat */}
          <div className="wa-chat-bg relative h-[23rem] overflow-hidden" aria-live="off">
            {/* pinned date chip + fade so older messages slide away under the header cleanly */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-12 bg-gradient-to-b from-wa-chat via-wa-chat/80 to-transparent" aria-hidden="true" />
            <span className="absolute left-1/2 top-2 z-20 -translate-x-1/2 rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-medium text-navy-900/60 shadow-sm">
              TODAY
            </span>
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 px-3 pb-4">
            {visible.map((m, i) =>
              m.from === "typing" ? (
                <div key={`t${i}`} className="wa-bubble flex w-fit gap-1 rounded-2xl rounded-tl-sm bg-white px-3 py-2.5 shadow-sm">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="wa-typing-dot h-1.5 w-1.5 rounded-full bg-navy-900/50" />
                  ))}
                </div>
              ) : (
                <div key={`${step > script.length ? "x" : ""}${i}`} className={`wa-bubble max-w-[85%] ${m.from === "in" ? "self-end" : "self-start"}`}>
                  <div
                    className={`rounded-2xl px-3 py-2 text-[12.5px] leading-snug text-navy-900 shadow-sm ${
                      m.from === "in" ? "rounded-tr-sm bg-[#d9fdd3]" : "rounded-tl-sm bg-white"
                    }`}
                  >
                    {m.bot && (
                      <span className="mb-0.5 flex items-center gap-1 text-[10px] font-semibold text-wa-700">
                        <Bot className="h-3 w-3" /> Auto reply
                      </span>
                    )}
                    {m.text}
                    <span className="ml-2 inline-flex items-center gap-0.5 align-bottom text-[9px] text-navy-900/45">
                      10:4{i}
                      {m.from === "in" && <CheckCheck className="h-3 w-3 text-sky-500" />}
                    </span>
                  </div>
                  {m.buttons && (
                    <div className="mt-1 grid gap-1">
                      {m.buttons.map((b) => (
                        <span key={b} className="rounded-xl bg-white py-1.5 text-center text-[12px] font-semibold text-sky-600 shadow-sm">
                          {b}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )
            )}
            </div>
          </div>

          {/* composer */}
          <div className="flex items-center gap-2 bg-wa-chat px-3 pb-4 pt-1">
            <span className="flex-1 rounded-full bg-white px-4 py-2 text-[12px] text-navy-900/40">Message</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-wa-700 text-white">
              <Send className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>

      {/* floating stat chips */}
      <div className="animate-float absolute -left-6 top-24 hidden rounded-2xl border border-white/10 bg-white/95 p-3 shadow-xl backdrop-blur sm:block lg:-left-20">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold text-navy-900/55">
          <Megaphone className="h-3.5 w-3.5 text-wa-600" /> Campaign sent
        </p>
        <p className="mt-0.5 text-lg font-extrabold text-navy-900">12,480</p>
        <div className="mt-1.5 h-1.5 w-28 overflow-hidden rounded-full bg-navy-900/10">
          <div className="animate-grow-x h-full w-[96%] origin-left rounded-full bg-wa-500" />
        </div>
        <p className="mt-1 text-[10px] font-medium text-wa-700">96% delivered</p>
      </div>
      <div
        className="animate-float absolute -right-4 bottom-28 hidden rounded-2xl border border-white/10 bg-white/95 p-3 shadow-xl backdrop-blur sm:block lg:-right-16"
        style={{ animationDelay: "1.5s" }}
      >
        <p className="flex items-center gap-1.5 text-[11px] font-semibold text-navy-900/55">
          <CheckCheck className="h-3.5 w-3.5 text-sky-500" /> Read rate
        </p>
        <p className="mt-0.5 text-lg font-extrabold text-navy-900">87%</p>
        <div className="mt-1 flex h-6 items-end gap-1">
          {[40, 65, 50, 80, 70, 95].map((h, i) => (
            <span key={i} className="w-2.5 rounded-sm bg-wa-500/80" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
      <div
        className="animate-float absolute -left-4 bottom-10 z-30 hidden items-center gap-2 rounded-full border border-white/10 bg-navy-900/90 py-1.5 pl-1.5 pr-3 text-xs font-semibold text-white shadow-xl sm:flex lg:-left-16"
        style={{ animationDelay: "0.8s" }}
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-500 text-navy-900">
          <Users className="h-3.5 w-3.5" />
        </span>
        Chat assigned to an agent
      </div>
    </div>
  );
}

/* ───────── pricing ───────── */
const fmt = (n, cur) =>
  cur === "INR" ? `₹${n.toLocaleString("en-IN")}` : `$${n.toLocaleString("en-US")}`;
const lim = (n) => (n === -1 ? "Unlimited" : n.toLocaleString("en-IN"));

export function WhatsAppPricing() {
  const [cur, setCur] = useState("INR");

  return (
    <div id="whatsapp-pricing" className="scroll-mt-28">
      <SectionHeading eyebrow="WhatsPro Pricing" title="Simple, transparent" highlight="pricing." text={wa.pricingNote} />

      <Reveal className="mt-8 flex justify-center">
        <div role="group" aria-label="Currency" className="relative inline-flex rounded-full border border-navy-900/10 bg-white p-1 shadow-sm">
          <span
            className={`absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-wa-600 shadow-md shadow-wa-600/30 transition-transform duration-300 ${
              cur === "USD" ? "translate-x-full" : "translate-x-0"
            }`}
            aria-hidden="true"
          />
          {["INR", "USD"].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCur(c)}
              aria-pressed={cur === c}
              className={`relative z-10 w-24 rounded-full py-2 text-sm font-semibold transition-colors ${
                cur === c ? "text-white" : "text-navy-900/60 hover:text-navy-900"
              }`}
            >
              {c === "INR" ? "₹ INR" : "$ USD"}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
        {wa.plans.map((p, i) => {
          const hot = p.popular;
          return (
            <Reveal key={p.name} delay={i * 120} variant="flip" className={hot ? "lg:-my-4" : ""}>
              <div
                className={`relative flex h-full flex-col rounded-[2rem] p-8 transition-all duration-300 hover:-translate-y-1.5 ${
                  hot
                    ? "wa-border-glow text-white shadow-2xl shadow-wa-900/40"
                    : "border border-navy-900/10 bg-white hover:border-wa-500/40 hover:shadow-2xl hover:shadow-navy-900/10"
                }`}
              >
                {hot && (
                  <>
                    <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-wa-500/25 blur-3xl" aria-hidden="true" />
                    <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gradient-to-r from-wa-500 to-wa-700 px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
                      <Sparkles className="h-3.5 w-3.5" /> Best for teams
                    </span>
                  </>
                )}
                <h3 className="text-xl font-bold">{p.name}</h3>
                <p className={`mt-2 min-h-[3rem] text-sm leading-relaxed ${hot ? "text-white/65" : "text-navy-900/60"}`}>{p.description}</p>

                <p className="mt-6 flex items-end gap-1">
                  <span key={cur} className="wa-bubble text-5xl font-extrabold tracking-tight">{fmt(p.price[cur], cur)}</span>
                  <span className={`mb-1.5 text-sm ${hot ? "text-white/55" : "text-navy-900/50"}`}>/month</span>
                </p>

                <div className={`mt-6 grid grid-cols-2 gap-2 rounded-2xl p-3 text-xs ${hot ? "bg-white/[0.06]" : "bg-navy-50/70"}`}>
                  {[
                    { icon: MessageCircle, v: p.limits.messages, l: "messages / mo" },
                    { icon: Smartphone, v: p.limits.numbers, l: p.limits.numbers === 1 ? "WhatsApp number" : "WhatsApp numbers" },
                    { icon: Users, v: p.limits.members, l: "team members" },
                    { icon: Contact, v: p.limits.contacts, l: "contacts" },
                  ].map(({ icon: I, v, l }) => (
                    <span key={l} className="flex items-start gap-2 rounded-xl p-1.5">
                      <I className={`mt-0.5 h-4 w-4 shrink-0 ${hot ? "text-wa-400" : "text-wa-600"}`} />
                      <span>
                        <span className="flex items-center gap-1 text-sm font-bold">
                          {v === -1 ? <><InfinityIcon className="h-4 w-4" /> Unlimited</> : lim(v)}
                        </span>
                        <span className={hot ? "text-white/55" : "text-navy-900/55"}>{l}</span>
                      </span>
                    </span>
                  ))}
                </div>

                <ul className="mt-6 space-y-3 text-sm">
                  {wa.featureCatalog.map((f) => {
                    const on = p.permissions[f.key];
                    return (
                      <li key={f.key} className={`flex items-start gap-3 ${on ? "" : hot ? "text-white/35" : "text-navy-900/35"}`}>
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            on ? "bg-wa-500 text-white" : hot ? "bg-white/10" : "bg-navy-900/8"
                          }`}
                        >
                          {on ? <Check className="h-3 w-3" strokeWidth={3} /> : <X className="h-3 w-3" />}
                        </span>
                        <span className={on ? "" : "line-through decoration-1"}>{f.label}</span>
                      </li>
                    );
                  })}
                  {p.extras.map((x) => (
                    <li key={x} className="flex items-start gap-3 font-semibold">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500 text-navy-900">
                        <Sparkles className="h-3 w-3" />
                      </span>
                      {x}
                    </li>
                  ))}
                </ul>

                <a
                  href={wa.register}
                  target="_blank"
                  rel="noopener"
                  className={`btn mt-auto w-full translate-y-0 py-3.5 ${
                    hot
                      ? "mt-8 bg-wa-500 text-white shadow-lg shadow-wa-500/30 hover:-translate-y-0.5 hover:bg-wa-400"
                      : "mt-8 bg-navy-900 text-white hover:-translate-y-0.5 hover:bg-wa-700"
                  }`}
                >
                  Start free trial <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

