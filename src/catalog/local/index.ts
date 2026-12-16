import type { Catalog, Category, Collection, Lookbook, StoreSettings } from "../types";
import { media } from "./media";
import { products } from "./products";
import { sampleGraphics } from "./sample-graphics";

const categories: Category[] = [
  { id: "tops", label: "Tops" },
  { id: "shirts", label: "Shirts" },
  { id: "knitwear", label: "Knitwear" },
  { id: "sweats", label: "Sweats" },
];

const collections: Collection[] = [
  {
    id: "collection-01",
    slug: "collection-01",
    title: "The Collection",
    season: "Ready to print · Ghana",
    summary: "Everyday garments chosen to take a print: tees, sweats, knits and shirts. Pick a piece, then make it yours in the studio.",
    productIds: ["heavyweight-tee", "mariner-long-sleeve", "oxford-shirt", "lambswool-cardigan", "henley", "fleece-hoodie", "fleece-crew", "pique-polo"],
  },
];

const lookbooks: Lookbook[] = [
  {
    id: "lookbook-01",
    title: "Lookbook",
    season: "The Living Room · Studio",
    summary: "Pieces from the collection, worn the way they are meant to be: layered, unhurried, in plain light.",
    spreads: [
      {
        id: "opening",
        layout: "cinematic",
        looks: [
          {
            id: "look-01",
            title: "Moss and rust",
            caption: "Lambswool Cardigan in moss, open over the Long-Sleeve Henley in rust",
            tone: "bone",
            kind: "campaign",
            mediaId: "editorial/look-moss-rust",
            pieces: [
              { productId: "lambswool-cardigan", colorwayId: "moss", view: "front" },
              { productId: "henley", colorwayId: "rust", view: "front" },
            ],
          },
        ],
      },
      {
        id: "foundation",
        layout: "pair",
        note: "The Heavyweight Tee is the piece the rest of the collection is built on: 240 gsm jersey, dense enough to hold its line, in black and in bone.",
        looks: [
          {
            id: "look-02",
            title: "Black, side-lit",
            caption: "Heavyweight Tee in black",
            tone: "ink",
            kind: "campaign",
            mediaId: "editorial/look-black-tee",
            pieces: [{ productId: "heavyweight-tee", colorwayId: "black", view: "front" }],
          },
          {
            id: "detail-01",
            title: "The neck",
            caption: "Heavyweight Tee in bone, ribbed crew neck",
            tone: "bone",
            kind: "detail",
            mediaId: "editorial/detail-bone-tee",
            pieces: [{ productId: "heavyweight-tee", colorwayId: "bone", view: "front" }],
          },
        ],
      },
      {
        id: "coast",
        layout: "pair-flip",
        note: "The stripe is knitted in from dyed yarn, not printed on, so it stays sharp after years of washing.",
        looks: [
          {
            id: "look-03",
            title: "Stripe and oat",
            caption: "Mariner Long Sleeve with the Fleece Crew in oat over the shoulders",
            tone: "plaster",
            kind: "campaign",
            mediaId: "editorial/look-stripe-oat",
            pieces: [
              { productId: "mariner-long-sleeve", colorwayId: "ink-stripe", view: "front" },
              { productId: "fleece-crew", colorwayId: "oat", view: "front" },
            ],
          },
          {
            id: "detail-02",
            title: "Yarn-dyed stripe",
            caption: "Mariner Long Sleeve, boat neckline",
            tone: "plaster",
            kind: "detail",
            mediaId: "editorial/detail-mariner",
            pieces: [{ productId: "mariner-long-sleeve", colorwayId: "ink-stripe", view: "front" }],
          },
        ],
      },
      {
        id: "morning",
        layout: "wide",
        looks: [
          {
            id: "look-04",
            title: "Weekday morning",
            caption: "Fleece Hoodie in grey marl over the Oxford Shirt in pale blue",
            tone: "plaster",
            kind: "campaign",
            mediaId: "editorial/look-oxford-hoodie",
            pieces: [
              { productId: "fleece-hoodie", colorwayId: "grey-marl", view: "front" },
              { productId: "oxford-shirt", colorwayId: "pale-blue", view: "front" },
            ],
          },
        ],
      },
      {
        id: "cloth",
        layout: "materials",
        note: "Loopback fleece brushed on the reverse. Oxford cloth washed after sewing. Cloth chosen for how it wears in, not how it looks on the first day.",
        looks: [
          {
            id: "detail-03",
            title: "Loopback fleece",
            caption: "Fleece Hoodie, flat cotton drawcord",
            tone: "plaster",
            kind: "detail",
            mediaId: "editorial/detail-fleece",
            pieces: [{ productId: "fleece-hoodie", colorwayId: "grey-marl", view: "front" }],
          },
          {
            id: "detail-04",
            title: "Oxford cloth",
            caption: "Oxford Shirt, unlined button-down collar",
            tone: "plaster",
            kind: "detail",
            mediaId: "editorial/detail-oxford",
            pieces: [{ productId: "oxford-shirt", colorwayId: "pale-blue", view: "front" }],
          },
        ],
      },
    ],
  },
];

const settings: StoreSettings = {
  name: "The Living Room",
  description: "Custom apparel and print studio in Ghana. Design it in the studio, we print and finish it for you.",
  currency: "GHS",
  locale: "en-GH",
  lowStockThreshold: 3,
  orderPrefix: "TLR",
  contact: { email: "hello@thelivingroom.gh", phone: "", address: "Accra, Ghana" },
  // Live checkout is configured in the dashboard once Supabase is connected.
  checkout: {
    enabled: false,
    methods: [
      { id: "cod", label: "Cash on delivery", instructions: "Pay the courier in cash or by card when your order arrives.", enabled: true },
      { id: "bank-transfer", label: "Bank transfer", instructions: "We will email our bank details with your order reference. Your order ships once payment arrives.", enabled: false },
      { id: "pickup", label: "Pay at studio pickup", instructions: "Collect and pay at the studio. We will email you when your order is ready.", enabled: false },
    ],
  },
  shipping: { flatRate: 0, freeOver: null, note: "Printing and delivery are arranged once your design is confirmed. Prices include applicable taxes." },
  policies: {
    shipping: "We print to order. Most pieces are finished and dispatched within five working days; we will confirm timing with your order reference.",
    returns: "Because every piece is printed to order, we can only accept returns for faulty workmanship or a misprint. Contact the studio with your order reference within 14 days.",
  },
  rail: {
    eyebrow: "Custom apparel · Made in Ghana",
    heading: "Wear your idea.",
    caption: "Run a hand along the rail. Pick a piece, then open the studio to make it your own.",
    touchCaption: "Swipe along the rail, then tap a piece to bring it forward.",
    autoplay: false,
    placements: [
      { productId: "heavyweight-tee", colorwayId: "bone" },
      { productId: "mariner-long-sleeve", colorwayId: "ink-stripe" },
      { productId: "oxford-shirt", colorwayId: "pale-blue" },
      { productId: "lambswool-cardigan", colorwayId: "moss" },
      { productId: "henley", colorwayId: "rust" },
      { productId: "fleece-hoodie", colorwayId: "grey-marl" },
      { productId: "fleece-crew", colorwayId: "oat" },
      { productId: "heavyweight-tee", colorwayId: "black" },
    ],
  },
  home: {
    statement: {
      label: "The studio",
      body: "Bring us an idea and leave with something made for you — printed, finished and ready to wear.",
      aside: "Design in the browser, choose your garment and colour, and we take it from there. From one-off pieces to team orders, every job is printed and checked by hand.",
      mediaId: "editorial/detail-lambswool",
    },
    featuredCollectionId: "collection-01",
    featuredProductIds: ["lambswool-cardigan", "mariner-long-sleeve", "oxford-shirt", "fleece-hoodie"],
    lookbookId: "lookbook-01",
    sampleGraphics,
  },
  footer: {
    note: "A preview of The Living Room storefront and design studio.",
    links: [
      { label: "Shop all", href: "/shop" },
      { label: "Design studio", href: "/studio" },
      { label: "Lookbook", href: "/#lookbook" },
      { label: "Shipping and returns", href: "/info" },
    ],
  },
};

export const localCatalog: Catalog = { settings, categories, media, products, collections, lookbooks };
