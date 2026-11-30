"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import Shell from "@/components/Shell";
import { waLink } from "@/lib/assets";

const gallery = [
  {
    label: "Angle 01 — Cadran Primaire",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC75KdDh33UjuZ1JoJRTbV043RoEVKcMPcmqb9zrNhujCJTUreCJkMnFBRhqSTKDPY4a5cYIA4Eady7lIiTGCeIQk0OewmQPmbJ0grwA5nFMfK9BZYDgX6BQUsitAY7OG2pt51AkT0IAvvC-C6nQYmnYheeCk_JYIkb2Jdy3nNUbkhdUFmNG4MEBA76gDbDcqq7iQhOOPtDpZar8g-qx4JSd5tjDwsdfXB1hiFxCKGZ",
    alt: "Editorial macro studio photograph of the luxury Atelier No. 07 luxury chronograph watch dial. Pure obsidian sunburst texture, polished golden indices, sapphire crystal reflections, micro-chamfered hands, Swiss precision, museum pedestal aesthetic with warm gentle directional lighting on neutral stone background.",
  },
  {
    label: "Angle 02 — Calibre Manufacturé",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCfssQEfQYIqwhlUK8DgkOfx7MZTe_SapOCVCQnhg0xkWCp9JzNo5HysGbnGhhk9Rf9Ou-vElMCtdv02DcKg8ek79MsS_SyNciBbEOEdr251GuMitalli5EiqRU0WHc3HhCFSmvORkZoLsDFdeZrf4qJfQEqMv857NQJ6dyzryYIrJibpV7iaszzIDpxQdkL0KoR6PoTkxKzaKYAcuNibVlZhC8jhpAMWu5rjq-ch3a",
    alt: "Close-up macro shot of the exhibition sapphire caseback of a Swiss automatic mechanical chronograph watch. Intricate Côtes de Genève stripes, polished blued titanium screws, 22k gold rotor engraved with Atelier crest, ruby jewel bearings, high horology craftsmanship.",
  },
  {
    label: "Angle 03 — Au Poignet",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBGrIuIdMiBmluabyB-KzDcS5gy-TSCh1p9iAxOYwb8kT6PF0hp41cy9R_d4ePcTkPAU5S_22Sph_HJ9TEb4jd_aTg_Xf4QGKOB63h1Ndm_zZ_gVO-hnTtmBVAsDi4CnBSGO0y2XmTSeKlPST8WGscnbvrTDojDNsnSqi0bXyUaokwIeuEcI_yzbFgHX0vxSNuKzYVSyJa6yM0qGx7j5E0rklF1PDvgvETOI8VcBaiq",
    alt: "High-fashion lifestyle photograph of a bespoke tailored dark charcoal cashmere cuff revealing the Chronographe Royal Atelier No. 07 on an elegant wrist. Natural Parisian morning golden-hour light streaming through archival atelier windows.",
  },
  {
    label: "Angle 04 — Sellerie & Cuir",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCC7t_OCSNDwwnaqa8f5qssqxLCXO6DvrkDaXN73RA1ywuyIP0CtVEmkTaKmwvzuV984qTlwza8Tk1zFIdbZADQQu5M0UV-etHokdsNQ7L_u-One6htosJ1jwg-LpXYgiPWSMFg8WIQ_Nu2bkWidJSdtyhDX3xdAJq7hLD8yJlKUf4FLtD0gJ6FxgW9fMRfA4oAc937rVIFTyqsSE4N5oe4sjBFsTs1bLnYIK-BnLZs",
    alt: "Sensory tactile close-up photograph of hand-stitched noir alligator leather strap with tone-on-tone French waxed thread and brushed titanium deployant buckle. Subtle matte finish, warm rich organic textures of master leatherwork.",
  },
];

const caseOptions = [
  { name: "Brushed Titanium", display: "Brushed Titanium", price: 4950, swatch: "bg-outline-variant", note: "Inclus" },
  { name: "18k Rose Gold (+$1,400)", display: "Or Rose 18 Carats", price: 6350, swatch: "bg-secondary-container", note: "+$1,400" },
  { name: "Onyx DLC Black", display: "Onyx DLC Black Diamond", price: 5200, swatch: "bg-primary-container", note: "+$250" },
];

const strapOptions = [
  { name: "Alligator Noir", display: "Alligator Noir", icon: "watch_wake" },
  { name: "Milanese Mesh", display: "Maille Milanaise", icon: "grid_view" },
  { name: "Saddle Calfskin", display: "Veau Barénia", icon: "texture" },
];

const dialOptions = [
  { name: "Obsidian Sunburst", display: "Obsidian", swatch: "bg-primary ring-2 ring-primary-fixed" },
  { name: "Silver Opaline", display: "Argenté", swatch: "bg-surface-container-lowest" },
  { name: "Midnight Navy", display: "Nuit", swatch: "bg-tertiary-container" },
];

const accordions = [
  {
    id: "specs",
    title: "Fiche Technique & Mouvement",
    content: (
      <div className="space-y-2 text-on-surface-variant font-body-md text-caption leading-relaxed">
        <p>
          <strong className="text-on-surface font-medium">Calibre:</strong> Atelier Manufacture
          AL-8902 automatique à roue à colonnes et embrayage vertical.
        </p>
        <p>
          <strong className="text-on-surface font-medium">Fréquence:</strong> 28'800
          alternances/heure (4 Hz) assurant une fluidité millimétrée de la trotteuse centrale.
        </p>
        <p>
          <strong className="text-on-surface font-medium">Verre:</strong> Double saphir dôme
          inrayable avec traitement antireflet multicouche intérieur/extérieur.
        </p>
        <p>
          <strong className="text-on-surface font-medium">Finitions:</strong> Ponts anglées polis
          main, vis bleuies thermiquement, masse oscillante squelettée dorée.
        </p>
      </div>
    ),
  },
  {
    id: "craft",
    title: "Artisanat d’Art & Héritage",
    content: (
      <p className="font-body-md text-caption text-on-surface-variant leading-relaxed">
        Chaque exemplaire du Chronographe Royal No. 07 requiert plus de 160 heures d’assemblage
        méticuleux par nos maîtres horlogers au sein de notre atelier genevois. Du guillochage
        'Clous de Paris' aux coutures sellier réalisées à la main avec du fil ciré naturel,
        aucune concession n'est faite sur la pureté du geste ancestral.
      </p>
    ),
  },
  {
    id: "delivery",
    title: "Livraison Sécurisée & Garantie 5 Ans",
    content: (
      <div className="space-y-2.5">
        <div className="flex items-start space-x-2.5">
          <Icon className="text-secondary text-[18px] mt-0.5" name="flight_takeoff" />
          <p className="font-body-md text-caption text-on-surface-variant leading-relaxed">
            Expédition mondiale couronnée par coursier blindé sous scellé avec remise en mains
            propres sur signature et assurance intégrale.
          </p>
        </div>
        <div className="flex items-start space-x-2.5">
          <Icon className="text-secondary text-[18px] mt-0.5" name="verified_user" />
          <p className="font-body-md text-caption text-on-surface-variant leading-relaxed">
            Garantie Internationale Atelier de 5 ans avec révision complète offerte au 36ème mois
            dans n'importe lequel de nos salons partenaires.
          </p>
        </div>
      </div>
    ),
  },
];

const pairings = [
  {
    category: "Maroquinerie",
    name: "Étui Voyage Trois Montres",
    price: "$680",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBwLh5BYb9dojm77bELNWlNbUB-UdAk4Kx499komTxOL6IhMJ6k0RNpxC7z3MAYf1FTF9RGbBMUaOTN0MxkEsUxmpzlAe8d00I9U9ro0OsQ6wGZTVxtzcY8N2rYUW9jFDg4uiFMPu7kP4-VuZ6otbt0O7eYaUL3NonjzP06EdWVuVAONUJxB5Jh6dcFBd3e5tGlyEsVkzW_gejx1U2s16BZchY_-mKLKCnymSDBgX0U",
    alt: "Luxurious full-grain espresso saddle calfskin triple watch roll case resting on an aged dark oak library desk with golden brass hardware, editorial lighting.",
  },
  {
    category: "Bagagerie",
    name: "Sac Weekender No. 03",
    price: "$1,850",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA8LKCjB6EYhYyXVBnPOK9hk-ee0Uknw5tD4DpnB9-vVImJkSKMrBlnJnpzrL-PKKz0EglkJZpPK-HzdMs08QtYrW8-rN5cdT5p_Pjxi0FzjlON1BHaD7miuC-O2nCJdv6Dcuwe4vgvAUcJKZZLEt0ENtq02kVBaqO-NrU0OZXrGqgljQZT59I6XtJzwvHCVNjsOX0v3aK5bzt9sH0FAZblG6_Bgs9rGoKRyyaPsvOe",
    alt: "Artisanal black grained calfskin classic weekender travel bag with hand-painted edges and palladium lock hardware, museum lighting.",
  },
];

export default function ProductDetailsPage() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const [selectedCase, setSelectedCase] = useState(caseOptions[0]);
  const [selectedStrap, setSelectedStrap] = useState(strapOptions[0].name);
  const [selectedDial, setSelectedDial] = useState(dialOptions[0].name);
  const [qty, setQty] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [toast, setToast] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const track = galleryRef.current;
    if (!track) return;
    const onScroll = () => setSlide(Math.round(track.scrollLeft / track.clientWidth));
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  function goToSlide(index: number) {
    const track = galleryRef.current;
    if (!track) return;
    track.scrollTo({ left: track.clientWidth * index, behavior: "smooth" });
    setSlide(index);
  }

  function changeQty(delta: number) {
    setQty((current) => Math.max(1, Math.min(5, current + delta)));
  }

  const total = selectedCase.price * qty;
  const formatted = `$${total.toLocaleString("en-US")}`;

  function addToCart() {
    setToast(true);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(false), 2400);
  }

  return (
    <Shell title="Product Details" mainClassName="pb-32">
      <div className="flex flex-col w-full pb-32">
        {/* Top Gallery Carousel */}
        <section className="relative w-full bg-surface-container-low overflow-hidden">
          <div
            className="flex w-full overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar"
            ref={galleryRef}
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {gallery.map((slideItem) => (
              <div
                className="snap-start shrink-0 w-full relative aspect-[4/5] bg-surface-container-low flex items-center justify-center"
                key={slideItem.label}
              >
                <img alt={slideItem.alt} className="w-full h-full object-cover" src={slideItem.image} />
                <div className="absolute bottom-4 left-margin bg-surface/90 backdrop-blur-md px-3 py-1.5 shadow-sm">
                  <p className="font-label-caps text-label-caps uppercase text-on-surface">
                    {slideItem.label}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="absolute top-4 right-margin flex items-center space-x-2">
            <span className="bg-surface/90 backdrop-blur-md text-on-surface font-label-caps text-label-caps px-3 py-1 tracking-widest uppercase">
              Pièce Limitée
            </span>
          </div>

          <div className="absolute bottom-4 right-margin flex items-center space-x-1.5 bg-surface/80 backdrop-blur-md px-2.5 py-1.5">
            {gallery.map((slideItem, index) => (
              <button
                aria-label={`Slide ${index + 1}`}
                className={`${slide === index ? "w-5 bg-primary" : "w-2 bg-outline-variant"} h-0.5 transition-all duration-300`}
                key={slideItem.label}
                onClick={() => goToSlide(index)}
                type="button"
              />
            ))}
          </div>
        </section>

        {/* Product Header Block */}
        <section className="px-margin pt-6 pb-4 flex flex-col space-y-3 bg-surface">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="flex items-center text-secondary">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Icon className="text-[16px]" fill={1} key={star} name="star" />
                ))}
              </div>
              <span className="font-body-md text-caption text-on-surface-variant font-medium">
                5.0 (42 avis certifiés)
              </span>
            </div>
            <div className="bg-surface-container-high px-2.5 py-1">
              <span className="font-label-caps text-[9px] uppercase tracking-widest text-primary font-semibold">
                Tirage: 084 / 250
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <p className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-secondary font-semibold">
              Haute Horlogerie • Genève
            </p>
            <h2 className="font-headline-md text-headline-md text-on-surface tracking-tight leading-snug">
              Chronographe Royal Atelier No. 07
            </h2>
          </div>

          <div className="pt-2 flex flex-col space-y-1 bg-surface-container-lowest p-4 shadow-[0_1px_12px_rgba(0,0,0,0.03)]">
            <div className="flex items-baseline justify-between">
              <span className="font-price-lg text-price-lg text-primary font-semibold tracking-tight">
                {formatted}
              </span>
              <span className="font-caption text-caption text-on-surface-variant uppercase tracking-wider">
                TVA & Assurances Incluses
              </span>
            </div>
            <p className="font-body-md text-caption text-on-surface-variant leading-relaxed">
              Ou 4 versements sans intérêt de{" "}
              <strong className="text-on-surface font-semibold">
                ${(total / 4).toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </strong>{" "}
              via{" "}
              <span className="text-primary font-semibold underline underline-offset-2">
                Atelier Concierge Privé
              </span>
              .
            </p>
          </div>
        </section>

        {/* Interactive Variants Selection */}
        <section className="px-margin py-4 space-y-6 bg-surface">
          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <label className="font-label-caps text-label-caps uppercase text-on-surface tracking-widest">
                1. Boîtier & Finition :{" "}
                <span className="font-semibold text-primary">{selectedCase.display}</span>
              </label>
              <span className="font-caption text-[11px] text-on-surface-variant">Grade 5 Aerospace</span>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {caseOptions.map((option) => {
                const active = selectedCase.name === option.name;
                return (
                  <button
                    className={`w-full px-4 py-3 flex items-center justify-between text-left transition-all duration-150 ${
                      active
                        ? "bg-primary text-on-primary"
                        : "bg-surface-container-low text-on-surface hover:bg-surface-container"
                    }`}
                    key={option.name}
                    onClick={() => setSelectedCase(option)}
                    type="button"
                  >
                    <div className="flex items-center space-x-3">
                      <span className={`w-3.5 h-3.5 block ${option.swatch}`} />
                      <span className="font-body-md text-body-md tracking-wide">{option.display}</span>
                    </div>
                    <span
                      className={
                        active
                          ? "font-caption text-caption uppercase tracking-wider"
                          : option.note === "Inclus"
                            ? "font-caption text-caption uppercase tracking-wider"
                            : "font-label-caps text-[10px] tracking-wider font-semibold text-secondary"
                      }
                    >
                      {option.note}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <label className="font-label-caps text-label-caps uppercase text-on-surface tracking-widest">
                2. Bracelet Atelier :{" "}
                <span className="font-semibold text-primary">{selectedStrap}</span>
              </label>
              <span className="font-caption text-[11px] text-secondary font-medium">Fait Main</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {strapOptions.map((option) => {
                const active = selectedStrap === option.name;
                return (
                  <button
                    className={`p-3 flex flex-col items-center justify-center text-center transition-all space-y-1.5 ${
                      active
                        ? "bg-primary text-on-primary"
                        : "bg-surface-container-low text-on-surface hover:bg-surface-container"
                    }`}
                    key={option.name}
                    onClick={() => setSelectedStrap(option.name)}
                    type="button"
                  >
                    <Icon className="text-[20px]" name={option.icon} />
                    <span className="font-label-caps text-[10px] uppercase leading-tight">
                      {option.display}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <label className="font-label-caps text-label-caps uppercase text-on-surface tracking-widest">
                3. Nuance de Cadran :{" "}
                <span className="font-semibold text-primary">{selectedDial}</span>
              </label>
            </div>
            <div className="flex space-x-3 items-center">
              {dialOptions.map((option) => {
                const active = selectedDial === option.name;
                return (
                  <button
                    className={`flex-1 py-2.5 px-3 flex items-center justify-center space-x-2 ${
                      active ? "bg-primary text-on-primary" : "bg-surface-container-low text-on-surface hover:bg-surface-container"
                    }`}
                    key={option.name}
                    onClick={() => setSelectedDial(option.name)}
                    type="button"
                  >
                    <span className={`w-3 h-3 rounded-full ${option.swatch}`} />
                    <span className="font-label-caps text-[10px] uppercase">{option.display}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Technical Specs Matrix & Accordion */}
        <section className="px-margin py-4 space-y-3 bg-surface">
          <div className="bg-surface-container-lowest p-5 space-y-4 shadow-sm">
            <div className="flex items-center justify-between pb-3 bg-surface-container-low p-3">
              <div className="flex items-center space-x-2">
                <Icon className="text-[18px] text-secondary" name="verified" />
                <span className="font-label-caps text-label-caps uppercase text-on-surface tracking-wider">
                  Certificat Chronomètre COSC
                </span>
              </div>
              <span className="font-caption text-caption text-secondary font-semibold">
                Suisse N° 84920
              </span>
            </div>

            <div className="grid grid-cols-2 gap-y-3 gap-x-4 pt-1">
              {[
                { label: "Diamètre Boîtier", value: "41.0 mm" },
                { label: "Épaisseur Fine", value: "10.8 mm" },
                { label: "Réserve de Marche", value: "72 Heures (Double Barillet)" },
                { label: "Étanchéité", value: "10 ATM / 100 Mètres" },
              ].map((spec) => (
                <div key={spec.label}>
                  <p className="font-label-caps text-[9px] uppercase tracking-wider text-on-surface-variant">
                    {spec.label}
                  </p>
                  <p className="font-title text-body-md font-semibold text-on-surface">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-2">
            {accordions.map((item) => {
              const open = openAccordion === item.id;
              return (
                <div className="bg-surface-container-lowest shadow-sm overflow-hidden" key={item.id}>
                  <button
                    className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-surface-container-low transition-colors"
                    onClick={() => setOpenAccordion(open ? null : item.id)}
                    type="button"
                  >
                    <span className="font-body-md text-body-md font-semibold text-on-surface tracking-wide">
                      {item.title}
                    </span>
                    <Icon
                      className={`text-[20px] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                      name={open ? "expand_less" : "expand_more"}
                    />
                  </button>
                  {open && (
                    <div className="px-5 pb-5 pt-1 space-y-2 bg-surface-container-lowest">
                      {item.content}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Curated Pairings */}
        <section className="px-margin py-6 space-y-4 bg-surface">
          <div className="flex items-end justify-between">
            <div>
              <p className="font-label-caps text-label-caps uppercase text-secondary font-semibold">
                Le Vestiaire Horloger
              </p>
              <h3 className="font-headline-sm text-headline-sm text-on-surface tracking-tight">
                Pour Parfaire Votre Pièce
              </h3>
            </div>
            <Link
              className="font-label-caps text-[10px] uppercase text-primary underline underline-offset-4"
              href="/shop"
            >
              Voir Tout
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {pairings.map((item) => (
              <div className="flex flex-col bg-surface-container-lowest p-3 space-y-2.5 shadow-sm" key={item.name}>
                <div className="w-full aspect-[4/5] bg-surface-container-low overflow-hidden">
                  <img
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    src={item.image}
                  />
                </div>
                <div className="space-y-1">
                  <p className="font-label-caps text-[9px] uppercase tracking-wider text-on-surface-variant">
                    {item.category}
                  </p>
                  <h4 className="font-body-md text-body-md font-semibold text-on-surface truncate">
                    {item.name}
                  </h4>
                  <p className="font-price-lg text-body-md text-primary font-medium">{item.price}</p>
                </div>
                <button
                  className="w-full py-2 bg-surface-container text-on-surface font-label-caps text-[10px] uppercase tracking-wider hover:bg-primary hover:text-on-primary transition-colors"
                  onClick={addToCart}
                  type="button"
                >
                  Ajouter +
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Sticky Bottom Purchase Controls Drawer */}
        <aside className="fixed bottom-16 left-0 right-0 z-40 bg-surface/95 backdrop-blur-xl border-t border-surface-container-high px-margin py-3 shadow-[0_-8px_25px_rgba(0,0,0,0.06)]">
          <div className="max-w-md mx-auto flex flex-col space-y-2">
            <div className="flex items-center space-x-2">
              <div className="flex items-center bg-surface-container-low h-12 px-1">
                <button
                  aria-label="Decrease quantity"
                  className="w-8 h-10 flex items-center justify-center text-on-surface hover:text-primary transition-colors"
                  onClick={() => changeQty(-1)}
                  type="button"
                >
                  <Icon className="text-[16px]" name="remove" />
                </button>
                <span className="font-body-md text-body-md font-semibold text-on-surface px-2 min-w-[20px] text-center">
                  {qty}
                </span>
                <button
                  aria-label="Increase quantity"
                  className="w-8 h-10 flex items-center justify-center text-on-surface hover:text-primary transition-colors"
                  onClick={() => changeQty(1)}
                  type="button"
                >
                  <Icon className="text-[16px]" name="add" />
                </button>
              </div>

              <button
                className="h-12 px-4 bg-surface-container-lowest text-primary font-label-caps text-label-caps uppercase tracking-widest shadow-sm hover:bg-surface-container transition-colors flex items-center justify-center"
                onClick={addToCart}
                title="Ajouter au Panier"
                type="button"
              >
                <Icon className="text-[18px]" name="shopping_bag" />
              </button>

              <Link
                className="flex-1 h-12 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-[0.18em] font-semibold flex items-center justify-center space-x-2 hover:bg-primary/90 transition-all shadow-md"
                href="/checkout"
              >
                <span>Commander • {formatted}</span>
                <Icon className="text-[18px]" name="arrow_forward" />
              </Link>
            </div>

            <button
              className="w-full py-1.5 flex items-center justify-center space-x-2 text-on-surface-variant hover:text-primary transition-colors"
              onClick={() =>
                window.open(
                  waLink(
                    `Bonjour Atelier Genève. Je souhaite initier la réservation privée pour la pièce 'Chronographe Royal Atelier No. 07' configurée en ${selectedCase.name}.`,
                  ),
                  "_blank",
                )
              }
              type="button"
            >
              <Icon className="text-[16px] text-secondary" name="chat" />
              <span className="font-label-caps text-[9px] uppercase tracking-widest">
                Réserver via Concierge WhatsApp Privé
              </span>
            </button>
          </div>
        </aside>

        {/* Interactive Added-To-Bag Toast Notification */}
        <div
          className={`fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-primary text-on-primary px-4 py-2.5 shadow-2xl transition-all duration-300 transform flex items-center space-x-3 ${
            toast ? "opacity-100 translate-y-0" : "opacity-0 pointer-events-none translate-y-2"
          }`}
        >
          <Icon className="text-[18px] text-secondary" name="done" />
          <span className="font-label-caps text-[10px] uppercase tracking-wider">
            Pièce ajoutée à votre sac Atelier
          </span>
        </div>
      </div>
    </Shell>
  );
}
