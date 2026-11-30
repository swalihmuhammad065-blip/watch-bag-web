"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import Shell from "@/components/Shell";
import { waLink } from "@/lib/assets";

const orderItems = [
  {
    name: "Chronomètre Souverain 39mm",
    detail: "18k Rose Gold · Caliber AT-902",
    price: "$5,400.00",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAjr9ALjAUv4w_ey42Xy8UwKAW3W45JHSEI-1SBn6gBXTovLB14fizWVDOqUZ-XPh_ZZSh3NKj9O3BQW2vpFGQLHJTCz9qiwk6I4LhQ6OVd10srwpeh9mQQXV1vrkvCG5OmiuIV88rM9hBZ4OZdRt5DAmTh7OmRH4puZA-VyDUrZlTu_gAjF7b8ASt7S2jeKCMbEk0c3Lp4FZE_-_AQ0Yl96DjQow12w85vW_o38U4P",
    alt: "Bespoke tourbillon luxury wristwatch with open-worked mechanism, alligator grain strap, matte obsidian framing, dramatic museum pedestal lighting",
  },
  {
    name: "Atelier Saddle Leather Folio",
    detail: "Havane Brown · Waxed Thread",
    price: "$1,250.00",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCnW_ihvle0Dqarvl5bgDLIOCbxpeQlNNOHOTcAHAcBJTU41m1DW-jZFO-BYEpyfMgYob5qR2aMPA-HDin_UeE1aKRtywDsCOfcZHMK3nqNblZEwTA7DPNXmDYftp6Q4SQ3wCyNki9hKtezmr14rvqCxZKlz9I7SSAz1Hyqd91sMJGrEHXghLQN7YPz5xqBgVHumPA6YcPQAv4_26fa_hOcQZN1CPGSXKhbMeAjOh1B",
    alt: "Handcrafted luxury full-grain calfskin leather folio with minimal brass hardware, artisan stitch detail, architectural studio lighting",
  },
  {
    name: "Grade 5 Titanium Bar Cufflinks",
    detail: "Brushed Finish · Hand-Anglage",
    price: "$560.00",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDtiBLuC84VIsbbPUXuQzJ8IOBt2gzf5w8OvJpjw8YIwENKcRXV5nN21hxelIyLV9XmKhHrQNEXYzEmCJTpR-OC83cjUOSVx_1WdzWO0Wi78zNq3NXjVA6mAmkX6zTTojIM8rQFniK-bVQ6A3ISDOo6nTUtii-wLoRu0R0Xrm6A_oNxcM00204XYE4gVxpQa_ljfY77wJqNPT3n1IFac_oXcn8bpPPePszLmZIsUTaS",
    alt: "Pure titanium precision mechanical cufflinks with hand-beveled edges, Swiss haute horlogerie aesthetic, velvet dark background",
  },
];

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4 shrink-0 fill-current" viewBox="0 0 24 24">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}

export default function CheckoutPage() {
  const [summaryOpen, setSummaryOpen] = useState(false);

  return (
    <Shell back eyebrow="Atelier" nav={false} showBag={false} title="Checkout">
      <section className="w-full px-margin py-5 sm:py-8">
        <div className="mx-auto max-w-[740px] bg-surface-container-lowest p-4 shadow-xl sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 bg-secondary-container px-2.5 py-1 font-label-caps text-[9px] uppercase tracking-wider text-on-secondary-container sm:text-[10px]">
              <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
              Fastest Order via WhatsApp
            </span>
            <span className="shrink-0 font-caption text-[10px] tracking-wider text-on-surface-variant sm:text-xs">
              GENÈVE · PARIS
            </span>
          </div>

          <div className="mt-4">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Direct Atelier Concierge
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-on-surface-variant">
              Our private salon verifies your selection and arranges immediate acquisition via WhatsApp.
            </p>
          </div>

          <div className="mt-5 border border-outline-variant bg-surface p-4">
            <button
              aria-controls="bag-dossier-details"
              aria-expanded={summaryOpen}
              className="flex w-full items-center justify-between gap-4 text-left"
              onClick={() => setSummaryOpen((open) => !open)}
              type="button"
            >
              <span>
                <span className="block font-label-caps text-[10px] uppercase tracking-wider text-on-surface-variant">
                  Bag Dossier (3 Pieces)
                </span>
                <span className="mt-1 block font-title text-title text-on-surface">
                  $7,210.00 USD
                </span>
              </span>
              <Icon
                className={`shrink-0 text-on-surface transition-transform duration-200 ${summaryOpen ? "rotate-180" : ""}`}
                name="expand_more"
              />
            </button>

            {summaryOpen && (
              <div className="mt-3 space-y-2 border-t border-outline-variant pt-3" id="bag-dossier-details">
                {orderItems.map((item) => (
                  <div className="flex items-center gap-3 bg-surface-container-low p-2" key={item.name}>
                    <img alt={item.alt} className="h-12 w-12 shrink-0 object-cover" src={item.image} />
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-medium text-on-surface">{item.name}</h3>
                      <p className="truncate text-xs text-on-surface-variant">{item.detail}</p>
                    </div>
                    <span className="shrink-0 text-sm font-medium text-on-surface">{item.price}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-5 flex items-center justify-between gap-4">
            <span className="font-label-caps text-[10px] uppercase tracking-wider text-on-surface-variant sm:text-xs">
              Total Investment
            </span>
            <span className="font-headline-sm text-headline-sm text-on-surface">$7,210.00 USD</span>
          </div>

          <a
            className="mt-3 inline-flex min-h-10 w-full items-center justify-center gap-2 bg-primary px-4 py-2.5 text-center font-label-caps text-xs uppercase tracking-wider text-on-primary shadow-md transition-colors hover:bg-primary-container sm:w-auto sm:text-sm sm:tracking-wider"
            href={waLink("Hello Atelier, please help me complete my order for the 3-piece bag dossier totaling $7,210.00 USD.")}
            rel="noopener noreferrer"
            target="_blank"
          >
            <WhatsAppIcon />
            <span>Complete Order via WhatsApp • +91 8848407135</span>
          </a>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-t border-outline-variant pt-3 text-center text-[9px] tracking-wide text-on-surface-variant sm:flex-nowrap sm:gap-x-3 sm:text-[10px]">
            <span>Dedicated Specialist (&lt; 2 mins)</span>
            <span aria-hidden="true" className="text-secondary">•</span>
            <span>Complimentary Certificate of Provenance</span>
            <span aria-hidden="true" className="text-secondary">•</span>
            <span>Atelier Genève</span>
          </div>
        </div>
      </section>
    </Shell>
  );
}
