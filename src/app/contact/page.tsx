"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import Shell from "@/components/Shell";
import { waLink } from "@/lib/assets";

const salons = [
  {
    tag: "Maison Flagship",
    name: "Genève • Rue du Rhône",
    hours: "Monday – Saturday • 10:00 – 19:00 CET",
    address: "42 Rue du Rhône, 1204 Genève, Switzerland",
    cta: "Book Geneva Private Viewing",
    message: "Hello, I would like to request a private appointment at Geneva Salon.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA8ISLNFYtSWnM52zxHfRo1feVFCAcm_E6oeGEEwwvlRAPqREvTjJJc9-0arnrtv46kDgW1xRO_JUGicsvN3mC4ZbcDxbwfhcJSn-eG_MF69lUdI1QNhv47NuH0Xs56rhM_0TmTXfCvm7i2ScI9g9a8lvNxE6QZ3ZHSNDiYVMHSmLzer0OSG-M_vMgTRow9b7e3cmmsJQWw1j-VfB8QyiDMT750RR-27nqynW2627JL",
    alt: "Intimate interior of an ultra-luxury Geneva horology boutique with warm ambient architectural lighting, dark walnut display tables, brushed brass details, and soft gallery spotlights illuminating mechanical watches under glass cases.",
  },
  {
    tag: "Atelier Salon",
    name: "Paris • Place Vendôme",
    hours: "Tuesday – Saturday • 11:00 – 19:30 CET",
    address: "18 Place Vendôme, 75001 Paris, France",
    cta: "Book Paris Private Viewing",
    message: "Hello, I would like to request a private appointment at Paris Salon.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuALrxdX7P7OAyx4BNI9WMHOZCP9YsL6bvX7LFSi2iwFgNYjHtiVh4aQcXIV94xLCnEIENO4cMX_1rCGuhmOXK2iwyn_dSfg62mg7UNtzGo80-0VL5v37WFg4-IIOdjlrnPPCBM5pyZ4iefBFFzmoB7P95qgStVnTpOvu_NUuQXybSCZ9hW2zXw8IXtpQGjaJHN2cA2GRJTuDa8LW0A0Vj_tmmT5xCS1j8aTm216uh5k",
    alt: "Chic Paris salon boutique at Place Vendome with minimalist Parisian limestone moldings, custom hand-stitched leather goods displayed on polished stone plinths, and warm museum lighting under high French ceilings.",
  },
];

const faqs = [
  {
    question: "How do custom timepiece commissions proceed?",
    answer:
      "Each bespoke timepiece begins with an exploratory design session with our Master Watchmaker in Geneva or via encrypted video link. From initial dial enamel render to movement assembly, commissions typically require between 8 to 20 weeks.",
  },
  {
    question: "What are the international armored shipping protocols?",
    answer:
      "Every Atelier piece is insured at full replacement value and conveyed via dedicated courier service with biometric recipient authentication upon delivery across 94 global territories.",
  },
  {
    question: "Can bespoke leather goods be monogrammed on request?",
    answer:
      "Complimentary hot-stamping in 24k gold leaf or blind deboss is available on all handcrafted calfskin and exotic hide articles. Specify your initials in the concierge request form.",
  },
];

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSent(true);
    }, 600);
  }

  return (
    <Shell title="Contact">
      <div className="flex flex-col w-full">
        {/* Brand Masthead Vignette */}
        <section className="px-margin pt-space-md pb-space-lg flex flex-col items-center text-center">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-surface-container-high rounded-full mb-space-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
            <span className="font-label-caps text-label-caps uppercase text-on-surface-variant tracking-widest">
              Geneva • Paris Atelier
            </span>
          </div>
          <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface tracking-tight font-normal max-w-xs mx-auto">
            Private Concierge & Client Services
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs max-w-sm">
            Bespoke timepieces, made-to-measure leather goods, and personalized consultations
            tailored to your collection.
          </p>
          <div className="mt-space-md flex items-center space-x-space-xs bg-surface-container-low px-4 py-2 rounded-full">
            <Icon className="text-[16px] text-secondary" name="verified_user" />
            <span className="font-caption text-caption text-on-surface-variant">
              Average response within 15 minutes
            </span>
          </div>
        </section>

        {/* Priority VIP Direct Channels */}
        <section className="px-margin space-y-space-sm mb-space-xl">
          <div className="flex items-center justify-between pb-space-xs">
            <span className="font-label-caps text-label-caps uppercase text-on-surface-variant tracking-wider">
              Priority Channels
            </span>
            <span className="font-caption text-caption text-secondary font-medium">
              VIP Access Active
            </span>
          </div>

          <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm space-y-space-sm transition-colors hover:bg-surface-container-low">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface">
                  <Icon className="text-[20px]" name="phone_iphone" />
                </div>
                <div>
                  <span className="font-label-caps text-label-caps uppercase text-on-surface-variant">
                    Direct Hotline & WhatsApp
                  </span>
                  <div className="font-title text-title text-on-surface font-semibold tracking-wide">
                    +91 8848407135
                  </div>
                </div>
              </div>
              <span className="inline-flex px-2 py-0.5 rounded text-[10px] font-semibold tracking-wider uppercase bg-secondary-container text-on-secondary-container">
                24/7 Available
              </span>
            </div>
            <p className="font-body-md text-caption text-on-surface-variant">
              Available 24/7 for VIP consultations &amp; instant order verification.
            </p>
            <div className="grid grid-cols-2 gap-space-xs pt-space-xs">
              <a
                className="flex items-center justify-center space-x-1.5 py-2.5 px-3 bg-primary text-on-primary rounded text-center transition-opacity hover:opacity-90"
                href="tel:8848407135"
              >
                <Icon className="text-[16px]" name="call" />
                <span className="font-label-caps text-label-caps uppercase tracking-wider">
                  Direct Call
                </span>
              </a>
              <a
                className="flex items-center justify-center space-x-1.5 py-2.5 px-3 bg-surface-container text-on-surface rounded text-center transition-colors hover:bg-surface-container-high"
                href="https://wa.me/918848407135"
                rel="noopener"
                target="_blank"
              >
                <Icon className="text-[16px]" name="chat" />
                <span className="font-label-caps text-label-caps uppercase tracking-wider">
                  WhatsApp
                </span>
              </a>
            </div>
          </div>

          <a
            className="block bg-surface-container-lowest p-space-md rounded-xl shadow-sm space-y-space-xs transition-colors hover:bg-surface-container-low group"
            href="mailto:swalihmuhammad065@gmail.com"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface shrink-0">
                  <Icon className="text-[20px]" name="mark_email_read" />
                </div>
                <div className="min-w-0">
                  <span className="font-label-caps text-label-caps uppercase text-on-surface-variant">
                    Official Curatorial Desk
                  </span>
                  <div className="font-body-md text-on-surface font-semibold truncate tracking-tight">
                    swalihmuhammad065@gmail.com
                  </div>
                </div>
              </div>
              <Icon
                className="text-[20px] text-on-surface-variant group-hover:translate-x-0.5 transition-transform shrink-0 pt-2"
                name="north_east"
              />
            </div>
            <p className="font-body-md text-caption text-on-surface-variant pl-[3.25rem]">
              Inquiries, bespoke commissions, and press requests.
            </p>
          </a>

          <a
            className="block bg-surface-container-lowest p-space-md rounded-xl shadow-sm space-y-space-xs transition-colors hover:bg-surface-container-low group"
            href="https://instagram.com/_swalieee"
            rel="noopener"
            target="_blank"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface shrink-0">
                  <Icon className="text-[20px]" name="photo_camera" />
                </div>
                <div className="min-w-0">
                  <span className="font-label-caps text-label-caps uppercase text-on-surface-variant">
                    Social Journal & Releases
                  </span>
                  <div className="font-title text-title text-on-surface font-semibold">
                    @_swalieee
                  </div>
                </div>
              </div>
              <Icon
                className="text-[20px] text-on-surface-variant group-hover:translate-x-0.5 transition-transform shrink-0 pt-2"
                name="north_east"
              />
            </div>
            <p className="font-body-md text-caption text-on-surface-variant pl-[3.25rem]">
              Curated editorials, new releases, and daily horology highlights.
            </p>
          </a>
        </section>

        {/* Interactive Concierge Form */}
        <section className="px-margin mb-space-xl">
          <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm space-y-space-md">
            <div className="space-y-1">
              <span className="font-label-caps text-label-caps uppercase text-secondary">
                Private Request
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-medium">
                Direct Inquiry to Concierge
              </h3>
              <p className="font-caption text-caption text-on-surface-variant">
                Each inquiry is individually reviewed by a senior specialist in Geneva or Paris.
              </p>
            </div>

            <form className="space-y-space-md pt-2" onSubmit={handleSubmit}>
              <div className="space-y-1">
                <label className="font-label-caps text-label-caps uppercase text-on-surface-variant block">
                  Full Name
                </label>
                <input
                  className="w-full bg-surface-container-low text-on-surface px-4 py-3 rounded text-sm focus:outline-none focus:bg-surface-container transition-colors"
                  placeholder="e.g. Lord Julian Vance"
                  required
                  type="text"
                />
              </div>

              <div className="space-y-1">
                <label className="font-label-caps text-label-caps uppercase text-on-surface-variant block">
                  Email Address
                </label>
                <input
                  className="w-full bg-surface-container-low text-on-surface px-4 py-3 rounded text-sm focus:outline-none focus:bg-surface-container transition-colors"
                  placeholder="name@domain.com"
                  required
                  type="email"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="font-label-caps text-label-caps uppercase text-on-surface-variant">
                    Phone Number
                  </label>
                  <span className="font-caption text-[10px] text-on-surface-variant uppercase">
                    Optional
                  </span>
                </div>
                <input
                  className="w-full bg-surface-container-low text-on-surface px-4 py-3 rounded text-sm focus:outline-none focus:bg-surface-container transition-colors"
                  placeholder="+1 (000) 000-0000"
                  type="tel"
                />
              </div>

              <div className="space-y-1">
                <label className="font-label-caps text-label-caps uppercase text-on-surface-variant block">
                  Inquiry Type
                </label>
                <div className="relative">
                  <select className="w-full appearance-none bg-surface-container-low text-on-surface px-4 py-3 rounded text-sm focus:outline-none focus:bg-surface-container transition-colors pr-10">
                    <option value="watch">Custom Watch Commission</option>
                    <option value="leather">Leather Monogramming & Bespoke Goods</option>
                    <option value="status">Order Status & Authenticity Verification</option>
                    <option value="salon">Private Salon Booking (Geneva or Paris)</option>
                  </select>
                  <Icon
                    className="absolute right-3 top-3.5 text-on-surface-variant pointer-events-none text-[18px]"
                    name="expand_more"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-label-caps text-label-caps uppercase text-on-surface-variant block">
                  Message & Specifications
                </label>
                <textarea
                  className="w-full bg-surface-container-low text-on-surface p-4 rounded text-sm focus:outline-none focus:bg-surface-container transition-colors resize-none"
                  placeholder="Specify your desired materials, complications, or salon preference..."
                  required
                  rows={4}
                />
              </div>

              {!sent && (
                <div className="pt-2">
                  <button
                    className={`w-full py-4 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-widest flex items-center justify-center space-x-2 transition-transform active:scale-[0.99] ${
                      submitting ? "opacity-50 pointer-events-none" : ""
                    }`}
                    type="submit"
                  >
                    <span>{submitting ? "Submitting..." : "Send Inquiry to Concierge"}</span>
                    <Icon className="text-[16px]" name="arrow_forward" />
                  </button>
                </div>
              )}

              {sent && (
                <div className="p-space-sm bg-surface-container text-on-surface rounded text-center space-y-1">
                  <div className="flex items-center justify-center space-x-1 text-secondary">
                    <Icon className="text-[18px]" fill={1} name="done_all" />
                    <span className="font-label-caps text-label-caps uppercase">
                      Inquiry Transmitted
                    </span>
                  </div>
                  <p className="font-caption text-caption text-on-surface-variant">
                    Our concierge will contact you at your provided coordinates within 15 minutes.
                  </p>
                </div>
              )}
            </form>
          </div>
        </section>

        {/* Physical Salons */}
        <section className="px-margin mb-space-xl space-y-space-md">
          <div className="flex items-baseline justify-between">
            <h3 className="font-headline-sm text-headline-sm text-on-surface font-medium">
              Boutique Salons
            </h3>
            <span className="font-label-caps text-label-caps uppercase text-on-surface-variant">
              By Appointment Only
            </span>
          </div>

          {salons.map((salon) => (
            <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm" key={salon.name}>
              <div
                className="h-44 w-full bg-cover bg-center relative"
                style={{ backgroundImage: `url('${salon.image}')` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent flex items-end p-space-md">
                  <div className="text-on-primary">
                    <span className="font-label-caps text-label-caps uppercase text-secondary-fixed">
                      {salon.tag}
                    </span>
                    <h4 className="font-headline-sm text-headline-sm font-normal">{salon.name}</h4>
                  </div>
                </div>
              </div>
              <div className="p-space-md space-y-space-sm">
                <div className="space-y-1">
                  <p className="font-body-md text-caption text-on-surface-variant flex items-center space-x-1.5">
                    <Icon className="text-[16px] text-secondary" name="schedule" />
                    <span>{salon.hours}</span>
                  </p>
                  <p className="font-body-md text-caption text-on-surface-variant flex items-center space-x-1.5">
                    <Icon className="text-[16px] text-secondary" name="pin_drop" />
                    <span>{salon.address}</span>
                  </p>
                </div>
                <div className="pt-space-xs">
                  <a
                    className="block w-full text-center py-2.5 bg-surface-container text-on-surface hover:bg-surface-container-high rounded font-label-caps text-label-caps uppercase tracking-wider transition-colors"
                    href={waLink(salon.message)}
                    rel="noopener"
                    target="_blank"
                  >
                    {salon.cta}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Curatorial FAQ Accordion */}
        <section className="px-margin mb-space-2xl space-y-space-md">
          <div className="space-y-1">
            <span className="font-label-caps text-label-caps uppercase text-on-surface-variant tracking-wider">
              Assistance & Provenance
            </span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface font-medium">
              Bespoke Inquiries FAQ
            </h3>
          </div>
          <div className="space-y-space-xs">
            {faqs.map((faq) => (
              <details className="group bg-surface-container-lowest rounded-xl p-space-md shadow-sm" key={faq.question}>
                <summary className="flex justify-between items-center cursor-pointer list-none">
                  <span className="font-title text-caption sm:text-title text-on-surface font-semibold pr-2">
                    {faq.question}
                  </span>
                  <Icon
                    className="text-on-surface-variant text-[20px] transition-transform group-open:rotate-180"
                    name="expand_more"
                  />
                </summary>
                <p className="font-body-md text-caption text-on-surface-variant mt-space-sm pt-space-xs border-t border-surface-container">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </Shell>
  );
}
