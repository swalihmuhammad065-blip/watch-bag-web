"use client";

import { useRef, useState } from "react";
import Icon from "@/components/Icon";
import Shell from "@/components/Shell";
import { WHATSAPP_NUMBER, waLink } from "@/lib/assets";

const orderItems = [
  {
    name: "Chronomètre Souverain 39mm",
    detail: "18k Rose Gold • Caliber AT-902",
    price: "$5,400.00",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAjr9ALjAUv4w_ey42Xy8UwKAW3W45JHSEI-1SBn6gBXTovLB14fizWVDOqUZ-XPh_ZZSh3NKj9O3BQW2vpFGQLHJTCz9qiwk6I4LhQ6OVd10srwpeh9mQQXV1vrkvCG5OmiuIV88rM9hBZ4OZdRt5DAmTh7OmRH4puZA-VyDUrZlTu_gAjF7b8ASt7S2jeKCMbEk0c3Lp4FZE_-_AQ0Yl96DjQow12w85vW_o38U4P",
    alt: "Bespoke tourbillon luxury wristwatch with open-worked mechanism, alligator grain strap, matte obsidian framing, dramatic museum pedestal lighting",
  },
  {
    name: "Atelier Saddle Leather Folio",
    detail: "Havane Brown • Waxed Thread",
    price: "$1,250.00",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCnW_ihvle0Dqarvl5bgDLIOCbxpeQlNNOHOTcAHAcBJTU41m1DW-jZFO-BYEpyfMgYob5qR2aMPA-HDin_UeE1aKRtywDsCOfcZHMK3nqNblZEwTA7DPNXmDYftp6Q4SQ3wCyNki9hKtezmr14rvqCxZKlz9I7SSAz1Hyqd91sMJGrEHXghLQN7YPz5xqBgVHumPA6YcPQAv4_26fa_hOcQZN1CPGSXKhbMeAjOh1B",
    alt: "Handcrafted luxury full-grain calfskin leather folio with minimal brass hardware, artisan stitch detail, architectural studio lighting",
  },
  {
    name: "Grade 5 Titanium Bar Cufflinks",
    detail: "Brushed Finish • Hand-Anglage",
    price: "$560.00",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDtiBLuC84VIsbbPUXuQzJ8IOBt2gzf5w8OvJpjw8YIwENKcRXV5nN21hxelIyLV9XmKhHrQNEXYzEmCJTpR-OC83cjUOSVx_1WdzWO0Wi78zNq3NXjVA6mAmkX6zTTojIM8rQFniK-bVQ6A3ISDOo6nTUtii-wLoRu0R0Xrm6A_oNxcM00204XYE4gVxpQa_ljfY77wJqNPT3n1IFac_oXcn8bpPPePszLmZIsUTaS",
    alt: "Pure titanium precision mechanical cufflinks with hand-beveled edges, Swiss haute horlogerie aesthetic, velvet dark background",
  },
];

function WhatsAppIcon({ className = "w-4 h-4 fill-current" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}

export default function CheckoutPage() {
  const [summaryOpen, setSummaryOpen] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const addressRef = useRef<HTMLInputElement>(null);
  const cityRef = useRef<HTMLInputElement>(null);

  function placeOrder() {
    const name = nameRef.current?.value || "Guest";
    const phone = phoneRef.current?.value || "8848407135";
    const address = addressRef.current?.value || "Geneva";
    const city = cityRef.current?.value || "Geneva";

    const message = encodeURIComponent(
      "Hello Atelier Luxury Concierge,\n\n" +
        "I wish to place an order directly:\n" +
        "• Client: " +
        name +
        "\n" +
        "• Contact: " +
        phone +
        "\n" +
        "• Destination: " +
        address +
        ", " +
        city +
        "\n" +
        "• Total Amount: $7,210.00 USD (3 items)\n" +
        "• Transit: VIP Insured Courier\n\n" +
        "Please confirm reservation and payment coordinates.",
    );

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  }

  return (
    <Shell back eyebrow="Atelier" nav={false} showBag={false} title="Checkout">
      <div className="flex flex-col w-full pb-12">
        {/* Sub-header & Security Badge */}
        <section className="px-margin pt-4 pb-3 flex items-center justify-between bg-surface">
          <button
            className="flex items-center space-x-1.5 text-on-surface hover:text-primary transition-colors focus:outline-none"
            onClick={() => history.back()}
            type="button"
          >
            <Icon className="text-[18px]" name="arrow_back" />
            <span className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface">
              Return to Bag
            </span>
          </button>
          <div className="flex items-center space-x-1 bg-surface-container-high px-2.5 py-1 rounded-full">
            <Icon className="text-[14px] text-secondary" name="lock" />
            <span className="font-caption text-caption text-on-surface-variant font-medium tracking-wider uppercase">
              256-Bit Encrypted
            </span>
          </div>
        </section>

        {/* WhatsApp Concierge Hero Callout */}
        <section className="px-margin my-3">
          <div className="bg-primary text-on-primary p-5 relative overflow-hidden shadow-xl">
            <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-secondary/15 rounded-full blur-2xl pointer-events-none" />
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center space-x-1.5 bg-secondary-container text-on-secondary-container px-2 py-0.5 font-label-caps text-label-caps uppercase tracking-wider font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                <span>Fastest Order via WhatsApp</span>
              </span>
              <span className="font-caption text-caption text-on-primary-container tracking-wider">
                GENÈVE • PARIS
              </span>
            </div>
            <h2 className="font-headline-sm text-headline-sm text-on-primary mb-1">
              Direct Atelier Concierge
            </h2>
            <p className="font-body-md text-body-md text-surface-container-high mb-4 font-light leading-relaxed">
              Skip manual entry. Our private salon verifies your selection, confirms insured
              transport, and arranges immediate private acquisition over verified WhatsApp.
            </p>
            <a
              className="w-full flex items-center justify-center space-x-2 py-3 px-4 bg-secondary-container hover:bg-secondary-fixed-dim text-on-secondary-container font-label-caps text-label-caps uppercase tracking-widest font-semibold transition-all shadow-md active:scale-[0.99]"
              href={waLink("Hello Atelier, I would like to place an order for my bag items totaling $7,210")}
              id="heroWaBtn"
              rel="noopener noreferrer"
              target="_blank"
            >
              <WhatsAppIcon />
              <span>Complete via WhatsApp (+91 8848407135)</span>
            </a>
            <div className="mt-2.5 flex items-center justify-center space-x-1.5 text-on-primary-container">
              <Icon className="text-[14px]" name="headset_mic" />
              <span className="font-caption text-caption">
                Dedicated Specialist • Average response time {"<"} 2 mins
              </span>
            </div>
          </div>
        </section>

        {/* Accordion: Order Summary */}
        <section className="px-margin my-2">
          <div className="bg-surface-container-lowest p-4 shadow-sm">
            <button
              className="w-full flex items-center justify-between text-left focus:outline-none"
              onClick={() => setSummaryOpen((open) => !open)}
              type="button"
            >
              <div className="flex items-center space-x-3">
                <Icon className="text-primary text-[20px]" name="shopping_bag" />
                <div>
                  <span className="font-label-caps text-label-caps uppercase text-on-surface-variant tracking-wider block">
                    Bag Dossier (3 Pieces)
                  </span>
                  <span className="font-title text-title text-on-surface">$7,210.00 USD</span>
                </div>
              </div>
              <Icon
                className={`text-on-surface transition-transform duration-200 ${summaryOpen ? "rotate-180" : ""}`}
                name="expand_more"
              />
            </button>

            {summaryOpen && (
              <div className="pt-4 mt-3">
                {orderItems.map((item, index) => (
                  <div
                    className={`flex space-x-3 py-2 bg-surface-container-low p-2.5 ${
                      index < orderItems.length - 1 ? "mb-2" : ""
                    }`}
                    key={item.name}
                  >
                    <img
                      alt={item.alt}
                      className="w-16 h-16 object-cover bg-surface-container-high"
                      src={item.image}
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-title text-title text-on-surface truncate">{item.name}</h4>
                      <p className="font-caption text-caption text-on-surface-variant">{item.detail}</p>
                      <div className="flex items-center justify-between mt-1">
                        <span className="font-caption text-caption text-on-surface-variant">Qty: 01</span>
                        <span className="font-body-md text-body-md text-on-surface font-semibold">
                          {item.price}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="mt-4 pt-3 flex flex-col space-y-1.5 bg-surface p-3">
                  <div className="flex justify-between font-caption text-caption text-on-surface-variant">
                    <span>Subtotal</span>
                    <span>$7,210.00</span>
                  </div>
                  <div className="flex justify-between font-caption text-caption text-on-surface-variant">
                    <span>VIP Courier Insurance</span>
                    <span className="text-secondary font-medium uppercase tracking-wider">
                      Complimentary
                    </span>
                  </div>
                  <div className="flex justify-between font-title text-title text-on-surface pt-2">
                    <span>Total Payable</span>
                    <span className="font-price-lg text-price-lg">$7,210.00</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Express Client & Delivery Registry */}
        <section className="px-margin my-3">
          <div className="bg-surface-container-lowest p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="font-label-caps text-label-caps uppercase text-on-surface-variant tracking-widest">
                Client Dossier
              </span>
              <span className="font-caption text-caption text-secondary flex items-center space-x-1">
                <Icon className="text-[14px]" name="verified" />
                <span>Verified Client: +91 8848407135</span>
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block font-label-caps text-label-caps uppercase text-on-surface-variant mb-1.5" htmlFor="clientName">
                  Full Legal Name
                </label>
                <input
                  className="w-full bg-surface-container-low px-3 py-2.5 font-body-md text-body-md text-on-surface placeholder:text-outline focus:bg-surface-container-lowest focus:outline-none transition-colors"
                  defaultValue="Lord Alexander Vance"
                  id="clientName"
                  ref={nameRef}
                  type="text"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-label-caps text-label-caps uppercase text-on-surface-variant mb-1.5" htmlFor="clientPhone">
                    WhatsApp / Mobile
                  </label>
                  <input
                    className="w-full bg-surface-container-low px-3 py-2.5 font-body-md text-body-md text-on-surface focus:bg-surface-container-lowest focus:outline-none transition-colors"
                    defaultValue="+91 8848407135"
                    id="clientPhone"
                    ref={phoneRef}
                    type="tel"
                  />
                </div>
                <div>
                  <label className="block font-label-caps text-label-caps uppercase text-on-surface-variant mb-1.5" htmlFor="clientEmail">
                    Email Dispatch
                  </label>
                  <input
                    className="w-full bg-surface-container-low px-3 py-2.5 font-body-md text-body-md text-on-surface focus:bg-surface-container-lowest focus:outline-none transition-colors"
                    defaultValue="a.vance@atelier-vault.ch"
                    id="clientEmail"
                    type="email"
                  />
                </div>
              </div>

              <div>
                <label className="block font-label-caps text-label-caps uppercase text-on-surface-variant mb-1.5" htmlFor="clientAddress">
                  Destination Address
                </label>
                <input
                  className="w-full bg-surface-container-low px-3 py-2.5 font-body-md text-body-md text-on-surface focus:bg-surface-container-lowest focus:outline-none transition-colors"
                  defaultValue="44 Rue du Rhône, Private Residence"
                  id="clientAddress"
                  ref={addressRef}
                  type="text"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-label-caps text-label-caps uppercase text-on-surface-variant mb-1.5" htmlFor="clientCity">
                    City
                  </label>
                  <input
                    className="w-full bg-surface-container-low px-3 py-2.5 font-body-md text-body-md text-on-surface focus:bg-surface-container-lowest focus:outline-none transition-colors"
                    defaultValue="Geneva"
                    id="clientCity"
                    ref={cityRef}
                    type="text"
                  />
                </div>
                <div>
                  <label className="block font-label-caps text-label-caps uppercase text-on-surface-variant mb-1.5" htmlFor="clientZip">
                    Postal Code
                  </label>
                  <input
                    className="w-full bg-surface-container-low px-3 py-2.5 font-body-md text-body-md text-on-surface focus:bg-surface-container-lowest focus:outline-none transition-colors"
                    defaultValue="1204"
                    id="clientZip"
                    type="text"
                  />
                </div>
                <div>
                  <label className="block font-label-caps text-label-caps uppercase text-on-surface-variant mb-1.5" htmlFor="clientCountry">
                    Country
                  </label>
                  <input
                    className="w-full bg-surface-container-low px-3 py-2.5 font-body-md text-body-md text-on-surface focus:bg-surface-container-lowest focus:outline-none transition-colors"
                    defaultValue="Switzerland"
                    id="clientCountry"
                    type="text"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Shipping Protocol */}
        <section className="px-margin my-3">
          <div className="bg-surface-container-lowest p-5 shadow-sm">
            <span className="font-label-caps text-label-caps uppercase text-on-surface-variant tracking-widest block mb-3">
              Transit Logistics
            </span>
            <div className="space-y-2.5">
              <label className="flex items-start p-3 bg-surface-container-low cursor-pointer transition-all hover:bg-surface-container">
                <input className="mt-1 accent-primary w-4 h-4 cursor-pointer" defaultChecked name="shippingMethod" type="radio" value="courier" />
                <div className="ml-3 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-title text-title text-on-surface">VIP Insured Air Courier</span>
                    <span className="font-label-caps text-label-caps text-secondary uppercase font-semibold">
                      Complimentary
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant font-light text-sm mt-0.5">
                    Armored 2-3 business day hand delivery with white-glove unboxing.
                  </p>
                </div>
              </label>

              <label className="flex items-start p-3 bg-surface-container-low cursor-pointer transition-all hover:bg-surface-container">
                <input className="mt-1 accent-primary w-4 h-4 cursor-pointer" name="shippingMethod" type="radio" value="pickup" />
                <div className="ml-3 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-title text-title text-on-surface">Geneva Atelier Vault Pickup</span>
                    <span className="font-caption text-caption text-on-surface-variant uppercase">
                      By Appointment
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant font-light text-sm mt-0.5">
                    Private reception & champagne tasting at Rue du Rhône salon.
                  </p>
                </div>
              </label>
            </div>
          </div>
        </section>

        {/* Payment Archetype */}
        <section className="px-margin my-3">
          <div className="bg-surface-container-lowest p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="font-label-caps text-label-caps uppercase text-on-surface-variant tracking-widest">
                Settlement Route
              </span>
              <span className="font-caption text-caption text-secondary font-medium">
                WhatsApp Integrated
              </span>
            </div>
            <div className="space-y-2.5">
              <label className="flex items-start p-3.5 bg-surface-container cursor-pointer">
                <input className="mt-1 accent-primary w-4 h-4 cursor-pointer" defaultChecked name="paymentOption" type="radio" value="whatsapp_wire" />
                <div className="ml-3 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-title text-title text-on-surface flex items-center space-x-1.5">
                      <span>WhatsApp Wire / Direct Settlement</span>
                    </span>
                    <span className="bg-secondary-container text-on-secondary-container px-2 py-0.5 font-label-caps text-label-caps uppercase font-semibold">
                      Recommended
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant text-sm mt-1">
                    Direct transfer via WhatsApp Concierge (+91 8848407135). Instant invoice & bank
                    details provided immediately in chat.
                  </p>
                </div>
              </label>

              <label className="flex items-start p-3.5 bg-surface-container-low cursor-pointer hover:bg-surface-container">
                <input className="mt-1 accent-primary w-4 h-4 cursor-pointer" name="paymentOption" type="radio" value="card_pay" />
                <div className="ml-3 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-title text-title text-on-surface">Card / Apple Pay Checkout</span>
                    <span className="font-caption text-caption text-on-surface-variant">
                      Global Merchant
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant text-sm mt-1">
                    Secure online payment link forwarded through certified Atelier gateway.
                  </p>
                </div>
              </label>
            </div>
          </div>
        </section>

        {/* Sticky Luxury Action Floating Tray */}
        <section className="px-margin pt-4 pb-2">
          <div className="bg-surface-container-lowest p-4 shadow-xl flex flex-col space-y-3">
            <div className="flex items-center justify-between text-on-surface">
              <div>
                <span className="font-label-caps text-label-caps uppercase text-on-surface-variant block tracking-wider">
                  Total Investment
                </span>
                <span className="font-headline-sm text-headline-sm text-on-surface leading-tight">
                  $7,210.00 USD
                </span>
              </div>
              <div className="text-right">
                <span className="font-caption text-caption text-secondary block font-semibold">
                  Concierge Assigned
                </span>
                <span className="font-caption text-caption text-on-surface-variant">+91 8848407135</span>
              </div>
            </div>

            <button
              className="w-full py-4 px-6 bg-primary hover:bg-primary-container text-on-primary font-label-caps text-label-caps uppercase tracking-widest flex items-center justify-center space-x-2.5 transition-transform active:scale-[0.98] shadow-lg"
              onClick={placeOrder}
              type="button"
            >
              <WhatsAppIcon className="w-4 h-4 fill-current text-secondary-fixed" />
              <span>Order via WhatsApp: 8848407135</span>
            </button>

            <div className="flex items-center justify-between text-on-surface-variant font-caption text-caption pt-1">
              <span className="flex items-center space-x-1">
                <Icon className="text-[13px] text-secondary" name="verified_user" />
                <span>Complimentary Certificate of Provenance</span>
              </span>
              <span className="tracking-widest uppercase text-[10px]">Atelier Genève</span>
            </div>
          </div>
        </section>
      </div>
    </Shell>
  );
}
