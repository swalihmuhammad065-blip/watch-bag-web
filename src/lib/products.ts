import { gallery as archiveGallery } from "@/lib/gallery";

export type ProductCategory = "watches" | "bags";
export type ProductTag = "limited" | "new" | "featured";

export type Product = {
  slug: string;
  name: string;
  line: string;
  detail: string;
  meta: string;
  footnote: string;
  price: number;
  category: ProductCategory;
  tags: ProductTag[];
  material: string;
  color: string;
  size?: string;
  badge?: { text: string; className: string };
  image: string;
  gallery?: string[];
  alt: string;
  sales: number;
  added: number;
  rating: number;
  reviews: number;
  description: string;
  specs?: { label: string; value: string }[];
};

const PDP_IMAGES = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuC75KdDh33UjuZ1JoJRTbV043RoEVKcMPcmqb9zrNhujCJTUreCJkMnFBRhqSTKDPY4a5cYIA4Eady7lIiTGCeIQk0OewmQPmbJ0grwA5nFMfK9BZYDgX6BQUsitAY7OG2pt51AkT0IAvvC-C6nQYmnYheeCk_JYIkb2Jdy3nNUbkhdUFmNG4MEBA76gDbDcqq7iQhOOPtDpZar8g-qx4JSd5tjDwsdfXB1hiFxCKGZ",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCfssQEfQYIqwhlUK8DgkOfx7MZTe_SapOCVCQnhg0xkWCp9JzNo5HysGbnGhhk9Rf9Ou-vElMCtdv02DcKg8ek79MsS_SyNciBbEOEdr251GuMitalli5EiqRU0WHc3HhCFSmvORkZoLsDFdeZrf4qJfQEqMv857NQJ6dyzryYIrJibpV7iaszzIDpxQdkL0KoR6PoTkxKzaKYAcuNibVlZhC8jhpAMWu5rjq-ch3a",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBGrIuIdMiBmluabyB-KzDcS5gy-TSCh1p9iAxOYwb8kT6PF0hp41cy9R_d4ePcTkPAU5S_22Sph_HJ9TEb4jd_aTg_Xf4QGKOB63h1Ndm_zZ_gVO-hnTtmBVAsDi4CnBSGO0y2XmTSeKlPST8WGscnbvrTDojDNsnSqi0bXyUaokwIeuEcI_yzbFgHX0vxSNuKzYVSyJa6yM0qGx7j5E0rklF1PDvgvETOI8VcBaiq",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCC7t_OCSNDwwnaqa8f5qssqxLCXO6DvrkDaXN73RA1ywuyIP0CtVEmkTaKmwvzuV984qTlwza8Tk1zFIdbZADQQu5M0UV-etHokdsNQ7L_u-One6htosJ1jwg-LpXYgiPWSMFg8WIQ_Nu2bkWidJSdtyhDX3xdAJq7hLD8yJlKUf4FLtD0gJ6FxgW9fMRfA4oAc937rVIFTyqsSE4N5oe4sjBFsTs1bLnYIK-BnLZs",
];

const atelierProducts: Product[] = [
  {
    slug: "chrono-royal-atelier-no-07",
    name: "Chronographe Royal Atelier No. 07",
    line: "Haute Horlogerie • Genève",
    detail: "Titanium • Alligator Noir • 72h Reserve",
    meta: "41mm • Titanium / Slate",
    footnote: "Tirage 084 / 250",
    price: 4950,
    category: "watches",
    tags: ["limited", "featured"],
    material: "titanium",
    color: "noir",
    size: "41mm",
    badge: { text: "Limited Run", className: "bg-primary text-on-primary" },
    image: PDP_IMAGES[0],
    gallery: PDP_IMAGES,
    alt: "Macro studio photograph of the Chronographe Royal Atelier No. 07 with an obsidian sunburst dial, polished gold indices and a hand-stitched black alligator strap on a neutral atelier pedestal.",
    sales: 96,
    added: 10,
    rating: 5,
    reviews: 42,
    description:
      "A column-wheel chronograph assembled by a single master watchmaker in Geneva. More than 160 hours of hand finishing separate each numbered example — from the Clous de Paris guilloché to the hand-sewn alligator strap.",
    specs: [
      { label: "Case Diameter", value: "41.0 mm" },
      { label: "Case Thickness", value: "10.8 mm" },
      { label: "Power Reserve", value: "72 Hours" },
      { label: "Water Resistance", value: "10 ATM / 100 m" },
    ],
  },
  {
    slug: "chrono-royal-41mm",
    name: "Chrono Royal 41mm",
    line: "Geneva Atelier",
    detail: "Grade 5 Titanium • Slate Sunburst",
    meta: "41mm • Titanium / Slate",
    footnote: "Geneva Atelier",
    price: 5200,
    category: "watches",
    tags: ["limited"],
    material: "titanium",
    color: "slate",
    size: "41mm",
    badge: { text: "Limited Run", className: "bg-primary text-on-primary" },
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDrxyiKfeQiKZNvah-BOzDe279qFpMQPeXD6d5qHVg-rO_47ecb6f61VWNemNHCJGCrfW_kPes7bwTxBzH9pIYwC2sbds9dVV2RN25w8gP2aPZzIwaN-4NHmvq6quTw-9zYTBFOS063W2MSgfCje6q6zxc-1lKj5G0OsQz_N67QYy--nscGofCRUj3LRo1iuFg8yg64D4fCwrqpjIC0nE3XkJn8QmfcOpcNyyM1My36",
    alt: "Minimalist luxury chronograph with a brushed titanium 41mm case and deep slate sunburst dial under neutral studio lighting.",
    sales: 92,
    added: 3,
    rating: 4.8,
    reviews: 36,
    description:
      "A restrained chronograph in Grade 5 aerospace titanium. The slate sunburst dial is lacquered in eleven passes, then hand-polished until the light travels across it in a single unbroken sweep.",
    specs: [
      { label: "Case Diameter", value: "41.0 mm" },
      { label: "Case Thickness", value: "11.2 mm" },
      { label: "Power Reserve", value: "60 Hours" },
      { label: "Water Resistance", value: "10 ATM / 100 m" },
    ],
  },
  {
    slug: "grand-tourer-duffel",
    name: "Grand Tourer Duffel",
    line: "Paris Salon",
    detail: "Full-Grain Calfskin • Brass Hardware",
    meta: "Full-Grain Leather",
    footnote: "Paris Salon",
    price: 2100,
    category: "bags",
    tags: [],
    material: "calfskin",
    color: "espresso",
    badge: { text: "Bestseller", className: "bg-surface-container-lowest text-on-surface shadow-xs" },
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDhesN9RXmBc-XML0xlrffeeflirs57As1JREmqd7hyikLP1Z3Lq2BbLD5VKyot3Pbqy3MTtruygPjgL4TiPZbw9IoftnhDAg9EsIpPrWW2grW63cYpAxTxBnJojubU7ToxcXPLko6E15cKtfVN42v79c3iqjqxiMy1qtDZwyWbfqi2XMRZ18mC3-P2yHB2pqSv1u6WtO9-iAeMEFGEUj-uyOwIiU-U3iyU-uyMnRut",
    alt: "Editorial photograph of an espresso dark brown grained leather weekender duffel with brushed brass hardware on a travertine podium.",
    sales: 98,
    added: 2,
    rating: 4.9,
    reviews: 44,
    description:
      "Forty-eight hours of travel in one silhouette. Vegetable-tanned full-grain calfskin, saddle-stitched with hand-waxed linen and closed with solid antique brass fasteners that age to a warm patina.",
    specs: [
      { label: "Capacity", value: "48 Litres" },
      { label: "Leather", value: "Full-Grain Calfskin" },
      { label: "Hardware", value: "Solid Antique Brass" },
      { label: "Weight", value: "1.9 kg" },
    ],
  },
  {
    slug: "heritage-submariner",
    name: "Heritage Submariner",
    line: "Caliber 312",
    detail: "39mm • Ceramic / Steel",
    meta: "39mm • Ceramic / Steel",
    footnote: "Caliber 312",
    price: 4150,
    category: "watches",
    tags: [],
    material: "steel",
    color: "noir",
    size: "39mm",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCQDrNFKcEksZLf_1edOzPBmWnMX-JWCZr6UWlqQK1EdCF5x5dYmkQgRrZFpc-v-MZnY0Xg2sAbn740cOdI9F38k0THleoquLt6hRaAqzFdeN4Dxbsj-j_-ShTbFWZnrbvdJ3bE_DYVwzoh3fwqpmUtnJrerNu0BN6aEvB8LscpxwKFHH23Obn7vd9q-Arge8XuxjTESbNLgAG9IvyiT4DV_HW7lEumU74yigUZFMPg",
    alt: "Stainless steel diving watch with a black ceramic bezel and geometric hour indices on a warm gray backdrop.",
    sales: 74,
    added: 5,
    rating: 4.7,
    reviews: 27,
    description:
      "A 39mm tool watch built to 100 metres. The ceramic bezel is laser-etched with a fully luminous minute track, and the crown guards are brushed by hand to match the case flanks.",
    specs: [
      { label: "Case Diameter", value: "39.0 mm" },
      { label: "Case Thickness", value: "12.1 mm" },
      { label: "Power Reserve", value: "38 Hours" },
      { label: "Water Resistance", value: "20 ATM / 200 m" },
    ],
  },
  {
    slug: "palazzo-minimalist-tote",
    name: "Palazzo Minimalist Tote",
    line: "Florence Cut",
    detail: "Noir Calfskin • Edge-Painted",
    meta: "Noir Calfskin",
    footnote: "Florence Cut",
    price: 1350,
    category: "bags",
    tags: ["new"],
    material: "calfskin",
    color: "noir",
    badge: { text: "New", className: "bg-secondary-container text-on-secondary-container" },
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBDHFw4lJO2QmQ3I96TSyp0ATyiMSm2YO6LfJ1bf_lbGiaKkNSUxa_aiSadAPq2xeFjcQQ4XBS9s-6UcpiTaXPZwBJVONGIEVhZwM7L8xVbuHzFBSIkQRMTWFr1AtbBcZ7mIB9LoA7eZvBNm_nlcS7ukgcLd09Nivmt_RlCqCDIpzF7mIZKUHR2s302qiKaNIzYPUH15PgDXxf6ymTa5JyOizA9mjvkGrwKUeoE3MyP",
    alt: "Unstructured jet-black calfskin tote with pristine edge paint and hand-stitched handles in soft gallery light.",
    sales: 55,
    added: 7,
    rating: 4.6,
    reviews: 19,
    description:
      "An unstructured tote cut from a single hide so the grain runs unbroken from base to handle. Edges are painted and burnished in seven layers by our Florence workshop.",
    specs: [
      { label: "Dimensions", value: "36 × 28 × 14 cm" },
      { label: "Leather", value: "Noir Full-Grain Calfskin" },
      { label: "Lining", value: "Suede Alcantara" },
      { label: "Weight", value: "0.8 kg" },
    ],
  },
  {
    slug: "skeleton-tourbillon",
    name: "Skeleton Tourbillon",
    line: "No. 04/10",
    detail: "Manual • 18k Rose Gold",
    meta: "Manual • 18k Rose",
    footnote: "No. 04/10",
    price: 8900,
    category: "watches",
    tags: ["limited"],
    material: "gold",
    color: "noir",
    badge: { text: "Piece Unique", className: "bg-primary text-on-primary" },
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAvpoFnrhjx1BFm6_2qg6MrcgWFrGWSNT6aUI6z5KI5SxqcOIGXwsGK1gDoB0QOqGp08RKpGt7VMZQVydP4s1uaxFXRqXbn1BcaNiZ5MsQgpXBdVFazCmHCEIMbrPwFrfvmvZge8u2dvnFZXkTtci279_jxkzoit3t-qIvcJkez4mnsWt5NU4-ZHvNMuf1McwpfxPMpfjeQJo7vLlFizoVyZcMW0UEFl-5bHeqnIvBW",
    alt: "Macro view of an open-worked skeleton movement with sapphire bridges and rose gold gearing in dramatic shadow.",
    sales: 41,
    added: 6,
    rating: 5,
    reviews: 12,
    description:
      "One of ten. Every bridge is skeletonised, bevelled and black-polished by hand before the tourbillon regulator is poised — a process that consumes four hundred hours across three artisans.",
    specs: [
      { label: "Case Diameter", value: "42.0 mm" },
      { label: "Movement", value: "Hand-Wound Tourbillon" },
      { label: "Power Reserve", value: "96 Hours" },
      { label: "Edition", value: "10 Pieces Worldwide" },
    ],
  },
  {
    slug: "vendome-crossbody",
    name: "Vendôme Crossbody",
    line: "Signature",
    detail: "Caramel Saddle Leather • Brass",
    meta: "Caramel Tone",
    footnote: "Signature",
    price: 1100,
    category: "bags",
    tags: [],
    material: "calfskin",
    color: "caramel",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDNQtQAyZtqgAn2iuPWvluakM0YkjxTSqdJlWv22LC8K3mWCHEj_1lMZeumfp2ikQ2W9WiH63rKqWk6w9ukhJurfR3ARrbbiHM9XVbE092HSpS519cQurIdJBJkPNIDsOQhXSKePcxhs-rxBW5ED_HUC1mGX9WAAAwuGZmfTEsPe7mrkYqGQ6aJ4M59vaLLrQYiNwBgnH8sZ8fEHwVCsAxEuLSqt2SiBAXqSrw0LLZ_",
    alt: "Warm caramel saddle leather crossbody bag with a matte brushed brass buckle on a light sandstone block.",
    sales: 63,
    added: 4,
    rating: 4.7,
    reviews: 33,
    description:
      "The house signature in miniature: a saddle-stitched crossbody with a hand-hammered brass buckle that darkens beautifully with wear.",
    specs: [
      { label: "Dimensions", value: "22 × 16 × 7 cm" },
      { label: "Leather", value: "Caramel Saddle Calfskin" },
      { label: "Strap", value: "Adjustable 96–118 cm" },
      { label: "Weight", value: "0.5 kg" },
    ],
  },
  {
    slug: "classic-dress-38mm",
    name: "Classic Dress 38mm",
    line: "Alligator Band",
    detail: "38mm • Porcelain Dial",
    meta: "38mm • Porcelain Dial",
    footnote: "Alligator Band",
    price: 2850,
    category: "watches",
    tags: [],
    material: "alligator",
    color: "ivory",
    size: "38mm",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCWz1G1nvj4QvxKiZNJZCmE7OSI-x9Bht56IzFFVuu9lTG-mLkFQL1P3m6zopT8sTpoBMzMpM9ss5VC9Cw1j-MNnCEzMqKqNH71LSwhjEchkGjCE8d1Nazypi6ZxJbeY1bo8aQieJ6P8T2pCtveX4yW_BPRxdYf-cqJtDC1JQtF3pqwQ0hoFRZOTFDPNwL2kdSF3bh7AB7sdJiJPDPt0masOoU12fysG9R8g6BXXEQY",
    alt: "Slim 38mm dress watch with a white enamel dial, Roman numerals and a dark brown alligator strap.",
    sales: 70,
    added: 1,
    rating: 4.8,
    reviews: 51,
    description:
      "A white enamel dial fired four times, paired with a hand-stitched alligator strap. At 7.9mm it disappears beneath a shirt cuff and reappears only when you want it to.",
    specs: [
      { label: "Case Diameter", value: "38.0 mm" },
      { label: "Case Thickness", value: "7.9 mm" },
      { label: "Power Reserve", value: "42 Hours" },
      { label: "Water Resistance", value: "3 ATM / 30 m" },
    ],
  },
  {
    slug: "executive-briefcase",
    name: "Executive Briefcase",
    line: "Bespoke Fit",
    detail: "Structured Pebble • Concealed Lock",
    meta: "Structured Pebble",
    footnote: "Bespoke Fit",
    price: 1800,
    category: "bags",
    tags: ["new"],
    material: "calfskin",
    color: "noir",
    badge: { text: "New", className: "bg-secondary-container text-on-secondary-container" },
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCI5K-rsGQPHVsIvgIXbsLoTlJez1qOZWiuShe6jT_yI_48DBXHkO5_Wg-4tR47JMdkXdRRMc7W2GAmwzaztIOR_8RzNTa8AKyXqlzPQBfWEtyV9KOmAFJr89rrX2y5fqHq61W14DHrQTqIxOpAN9kqJRI3rVopM-K4W7XyWnNVTKQUUp0BgUDl8Rlw7aFwpvwV_veV47PvHq9t2eR3hlpCKxfiblP45vdOT65uNJqm",
    alt: "Structured charcoal pebble-grain leather briefcase with a concealed lock and hand-rolled handles on a concrete plinth.",
    sales: 58,
    added: 8,
    rating: 4.6,
    reviews: 22,
    description:
      "Built around a hidden steel frame so the case holds its architecture whether empty or fully loaded. The lock is milled from a single billet and keyed to your initials on request.",
    specs: [
      { label: "Dimensions", value: "40 × 29 × 10 cm" },
      { label: "Leather", value: "Pebble-Grain Calfskin" },
      { label: "Fitting", value: "16-inch Laptop" },
      { label: "Weight", value: "1.6 kg" },
    ],
  },
  {
    slug: "chrono-no-iv",
    name: "Chronographe No. IV",
    line: "Swiss Caliber 714",
    detail: "Rose Gold • Onyx Dial • 72h Reserve",
    meta: "Rose Gold • Onyx Dial",
    footnote: "Numbered 12/50",
    price: 4850,
    category: "watches",
    tags: ["limited", "featured"],
    material: "gold",
    color: "noir",
    badge: { text: "Numbered 12/50", className: "bg-primary text-on-primary" },
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAJc-3bdBUSwkXrMQkZvSDl-DYbjNopCV0ifWkbflNwadC8JXFbgiAZJXZ1PuIoTluNimXaUSHV4LmHXKeoVlEgSUty0_FzkrtYRBk7rl6XV7jOAd3DO-zOhPOHtoZwLk-IFSEbudaCFx6z5SZ3ZoplRl6t1VxAN_12QQdZ-V7CWrtn-843eVpYYub3LjxhsQMEAfpXtCp3wPoK-dZyFdQ01Yj9Kw7aUOmVM2DBZqo2",
    alt: "Macro catalog photo of the Chronographe No. IV with an obsidian onyx dial, rose gold sub-dials and a sapphire tachymeter bezel.",
    sales: 88,
    added: 9,
    rating: 5,
    reviews: 28,
    description:
      "Fifty numbered examples. The onyx dial is cut from a single stone and mirror-polished so the rose gold sub-dials appear to float above it.",
    specs: [
      { label: "Case Diameter", value: "40.5 mm" },
      { label: "Case Material", value: "18k Rose Gold" },
      { label: "Power Reserve", value: "72 Hours" },
      { label: "Edition", value: "50 Pieces Worldwide" },
    ],
  },
  {
    slug: "le-sac-de-voyage-48h",
    name: "Le Sac De Voyage 48H",
    line: "Firenze Cuoio",
    detail: "Full-grain Italian Calfskin • Brass Fasteners",
    meta: "Full-Grain Italian Calfskin",
    footnote: "Artisanal Bespoke",
    price: 1920,
    category: "bags",
    tags: ["featured"],
    material: "calfskin",
    color: "espresso",
    badge: { text: "Artisanal Bespoke", className: "bg-secondary-fixed text-on-secondary-fixed" },
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCk0VvZTtARwq-mu3hwKon3vo8iGpdzgwOjVlz9EOnSOzERzwlFBuoz4MBa1fmA8Vh0HS23Z0pz5YYtXI484FfhHG3d7L_BlnhQB4uF3OxPny4iXFTM0qEihSnKAJ-kx7HUPezh_dfo2ZGEyVPYDu5i5Mbf09sG6rbkvBiRIxFE9ejRvtFQbVr7MeJ2ekMHTheCdO_-rzYnqCVbP2LJ3ONjV_VURMCFXtp3moABoUsE",
    alt: "Studio photograph of a weekend travel duffle in cognac vegetable-tanned Tuscan leather with antique brass zippers and rolled handles.",
    sales: 95,
    added: 9,
    rating: 5,
    reviews: 44,
    description:
      "Forty-eight hours of travel, hand-cut in Florence. The base is reinforced with a removable leather tray, and every stress point is double saddle-stitched in waxed linen.",
    specs: [
      { label: "Capacity", value: "46 Litres" },
      { label: "Leather", value: "Vegetable-Tanned Calfskin" },
      { label: "Hardware", value: "Antique Brass" },
      { label: "Weight", value: "1.8 kg" },
    ],
  },
  {
    slug: "elegance-automatique",
    name: "L'Élégance Automatique",
    line: "Geneva Hallmark",
    detail: "Exhibition Caseback • Ceramic Bezel",
    meta: "Ivory Enamel • Blue Steel",
    footnote: "Geneva Hallmark",
    price: 3400,
    category: "watches",
    tags: ["featured"],
    material: "steel",
    color: "ivory",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCeLZv8Ymi2zjPLpLyKbzNidH8fonF7C7j9ZTH-V3xmmDF9X9qazgduWCw2XWgI46LsDpeeXeby7Y2OH-4GJNd0SXhxfEm9PQNAVHKrehUcIeuNkaYgF6FLbfWY7gkGsURN3xIdFExydqBCQvwtfJQbEgMo1J38JQgGV71_9S39D9guOodCP_87fqPa3BdPKF6j1Mny5eNoJzLBOoOe_uX4BFjZ6TUdu-JymwN18jsN",
    alt: "Minimalist automatic dress watch with an ivory enamel face, blue steel hands and a mirror-polished ceramic bezel.",
    sales: 66,
    added: 8,
    rating: 4.5,
    reviews: 19,
    description:
      "An ultra-slim automatic with a mirror-polished ceramic bezel and heat-blued steel hands. The exhibition caseback reveals a rotor engraved by hand.",
    specs: [
      { label: "Case Diameter", value: "39.5 mm" },
      { label: "Case Thickness", value: "8.4 mm" },
      { label: "Power Reserve", value: "55 Hours" },
      { label: "Water Resistance", value: "5 ATM / 50 m" },
    ],
  },
  {
    slug: "florentine-saddle-bag",
    name: "The Florentine Saddle Bag",
    line: "Equestrian Line",
    detail: "Saddle Stitching • 24k Gilt Clasp",
    meta: "Amber Saddle Leather",
    footnote: "Equestrian Line",
    price: 1450,
    category: "bags",
    tags: ["featured"],
    material: "calfskin",
    color: "caramel",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA0wawt21RBRTOBCT3vgn3aFcUYIcb-SYpEiv7s9BiN2yPH5IYBsH4Z73H-dHUDog2Qk82AdfNVOHsY_DAMwyRa9xOR70UZLr9YJ0Q9TCF6krTGxYz65iyI-DaFcllTN4yl432qInoXvmo7wQ-PDpayslXsWRlyBlwSU0xVZiuqlOX4rO1-YlVcyJfR4_70ZUz0Y102WF54F2f_Kwvmlnh4Z78rOy5xuHb-ptF67Zm_",
    alt: "Equestrian saddle shoulder bag in warm amber leather with a hand-hammered 24k gold turn-lock clasp on an ivory backdrop.",
    sales: 71,
    added: 7,
    rating: 5,
    reviews: 31,
    description:
      "Drawn from our founder's riding archive. The turn-lock clasp is hand-hammered in 24k gilt brass, and the flap is edged with a burnished saddle roll that softens with every season.",
    specs: [
      { label: "Dimensions", value: "28 × 22 × 9 cm" },
      { label: "Leather", value: "Amber Saddle Calfskin" },
      { label: "Closure", value: "24k Gilt Turn-Lock" },
      { label: "Strap", value: "Adjustable Sling" },
    ],
  },
  {
    slug: "leather-watch-roll",
    name: "Leather Watch Roll",
    line: "Accessories",
    detail: "Noir Grain • Suede Interior",
    meta: "Noir Grain • 3 Slots",
    footnote: "3-Slots",
    price: 340,
    category: "bags",
    tags: [],
    material: "calfskin",
    color: "noir",
    badge: { text: "3-Slots", className: "bg-surface-container-lowest text-on-surface" },
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBYJ-1iGFyrPlQH3nF_UQWDPIalYq8ilNlbA0MIvdBRI07HMTV8g2JxLljgbO9u6S6WPBMCtUB-rJLo0ivecn1bcqLHbYhC8VFm-5BMROn3wt8itglI07aqVVXsOn1eOfwpri7-2PoL9e31m_kLZ8A1cfgRPLgKmHImsZEo-mYmFSNX8CzjRdNUs5wXV9wKHpprn4JEgZ77UuXDFFcruliSRrd3-svyd6BGK4U6P2ku",
    alt: "Cylindrical three-slot watch roll in black grained leather with a plush suede interior resting on limestone.",
    sales: 120,
    added: 6,
    rating: 4.8,
    reviews: 63,
    description:
      "Three cushioned slots in plush suede, rolled inside grained noir French leather and closed with a single brass stud. Sized for cabin baggage.",
    specs: [
      { label: "Capacity", value: "3 Watches" },
      { label: "Leather", value: "French Epsom Grain" },
      { label: "Lining", value: "Suede Alcantara" },
      { label: "Weight", value: "0.4 kg" },
    ],
  },
  {
    slug: "etui-voyage-trois-montres",
    name: "Étui Voyage Trois Montres",
    line: "Maroquinerie",
    detail: "Espresso Calfskin • Brass Hardware",
    meta: "Espresso Calfskin",
    footnote: "Handmade in Florence",
    price: 680,
    category: "bags",
    tags: [],
    material: "calfskin",
    color: "espresso",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBwLh5BYb9dojm77bELNWlNbUB-UdAk4Kx499komTxOL6IhMJ6k0RNpxC7z3MAYf1FTF9RGbBMUaOTN0MxkEsUxmpzlAe8d00I9U9ro0OsQ6wGZTVxtzcY8N2rYUW9jFDg4uiFMPu7kP4-VuZ6otbt0O7eYaUL3NonjzP06EdWVuVAONUJxB5Jh6dcFBd3e5tGlyEsVkzW_gejx1U2s16BZchY_-mKLKCnymSDBgX0U",
    alt: "Triple watch roll in espresso saddle calfskin with brass hardware resting on an aged oak library desk.",
    sales: 64,
    added: 5,
    rating: 4.9,
    reviews: 26,
    description:
      "A triple travel roll in espresso saddle calfskin with brass furniture, sized to sit flat in a carry-on and protect three pieces across any timezone.",
    specs: [
      { label: "Capacity", value: "3 Watches" },
      { label: "Leather", value: "Espresso Saddle Calfskin" },
      { label: "Hardware", value: "Solid Brass" },
      { label: "Weight", value: "0.6 kg" },
    ],
  },
  {
    slug: "sac-weekender-no-03",
    name: "Sac Weekender No. 03",
    line: "Bagagerie",
    detail: "Black Grained Calfskin • Palladium Lock",
    meta: "Black Grained Calfskin",
    footnote: "Hand-Painted Edges",
    price: 1850,
    category: "bags",
    tags: ["new"],
    material: "calfskin",
    color: "noir",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA8LKCjB6EYhYyXVBnPOK9hk-ee0Uknw5tD4DpnB9-vVImJkSKMrBlnJnpzrL-PKKz0EglkJZpPK-HzdMs08QtYrW8-rN5cdT5p_Pjxi0FzjlON1BHaD7miuC-O2nCJdv6Dcuwe4vgvAUcJKZZLEt0ENtq02kVBaqO-NrU0OZXrGqgljQZT59I6XtJzwvHCVNjsOX0v3aK5bzt9sH0FAZblG6_Bgs9rGoKRyyaPsvOe",
    alt: "Black grained calfskin weekender travel bag with hand-painted edges and palladium lock hardware in museum lighting.",
    sales: 52,
    added: 11,
    rating: 4.7,
    reviews: 18,
    description:
      "A structured weekender with hand-painted edges and palladium hardware. The base is fitted with five brass feet so the leather never meets the floor.",
    specs: [
      { label: "Capacity", value: "42 Litres" },
      { label: "Leather", value: "Grained Calfskin" },
      { label: "Hardware", value: "Palladium Finish" },
      { label: "Weight", value: "1.7 kg" },
    ],
  },
];

export function productSlug(name: string): string {
  return name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const archiveProducts: Product[] = archiveGallery
  .map((item): Product | null => {
    const slug = productSlug(item.name);
    if (atelierProducts.some((product) => product.slug === slug)) return null;
    const isWatch = item.category === "watches";
    return {
      slug,
      name: item.name,
      line: isWatch ? "Atelier Watch Archive" : "Atelier Leather Archive",
      detail: isWatch ? "Curated timepiece from the atelier archive" : "Curated leather piece from the atelier archive",
      meta: item.category,
      footnote: "Gallery Archive",
      price: isWatch ? 4500 : 1800,
      category: item.category,
      tags: [],
      material: isWatch ? "steel" : "calfskin",
      color: "atelier",
      image: item.src,
      alt: item.alt,
      sales: 50,
      added: 9,
      rating: 4.8,
      reviews: 0,
      description: item.alt,
      gallery: [item.src],
      specs: [
        { label: "Collection", value: item.category === "watches" ? "Watch Archive" : "Leather Archive" },
        { label: "Source", value: "Atelier Gallery" },
      ],
    } satisfies Product;
  })
  .filter((product): product is Product => product !== null);

export const products: Product[] = [...atelierProducts, ...archiveProducts];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function featuredProducts(): Product[] {
  return products.filter((product) => product.tags.includes("featured"));
}

export function relatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = products.filter(
    (candidate) => candidate.slug !== product.slug && candidate.category === product.category,
  );
  const others = products.filter(
    (candidate) => candidate.slug !== product.slug && candidate.category !== product.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function matchQuery(product: Product, query: string): boolean {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  const haystack = [
    product.name,
    product.line,
    product.detail,
    product.meta,
    product.footnote,
    product.material,
    product.color,
    product.size ?? "",
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(needle);
}

export function money(value: number): string {
  return `$${value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function moneyShort(value: number): string {
  return `$${value.toLocaleString("en-US")}`;
}
