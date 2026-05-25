/**
 * PREMIUM SITE — edit ONLY this file for content & business details.
 * All copy, contact info, services, testimonials, and media paths live here.
 */
window.SITE_CONFIG = {
  businessName: "Apex Meridian Studios",
  tagline: "Strategy, craft, and measurable growth for brands that refuse to blend in.",

  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  address: "42 Skyline Boulevard, Indiranagar, Bengaluru — 560038",
  timing: "Mon–Sat: 10:00 – 19:00 · Sun: By appointment",

  hero: {
    heading: "Design that converts. Engineering that scales.",
    subheading:
      "We build premium digital experiences — from brand systems to high-performance web — so your business looks and performs like market leaders.",
    primaryCta: "Start a project",
    secondaryCta: "View our work",
    primaryCtaHref: "#contact",
    secondaryCtaHref: "#gallery",
    heroDesktop: "images/hero-desktop.jpg",
    heroMobile: "images/hero-mobile.jpg",
  },

  /** Section headings & blurbs (all page copy lives in this file). */
  sectionCopy: {
    services: {
      label: "What we deliver",
      title: "Services engineered for outcomes",
      description: "Every engagement is tailored — these are the pillars most teams lean on.",
    },
    about: {
      title: "Built for brands with ambition",
    },
    aboutSecondary: {
      title: "Clarity from day one",
    },
    gallery: {
      label: "Selected work",
      title: "Gallery",
      description: "Tap any frame to view fullscreen.",
    },
    testimonials: {
      label: "Social proof",
      title: "What clients say",
      description: "Real feedback from teams we’ve shipped with.",
    },
    contact: {
      title: "Let’s build your next chapter",
    },
  },

  about: {
    lead: "About us",
    text:
      "We are a multidisciplinary team of strategists, designers, and developers obsessed with clarity and craft. Every engagement starts with understanding your customer, then we shape interfaces, motion, and messaging that feel inevitable — not decorative.",
    image: "images/img1.jpg",
    imageAlt: "Team collaboration in a modern studio",
  },

  aboutSecondary: {
    lead: "How we work",
    text:
      "Structured sprints, transparent timelines, and direct access to seniors who actually ship. No bloated decks — just sharp discovery, rapid prototypes, and polish until the details feel effortless on every device.",
    image: "images/img2.jpg",
    imageAlt: "Creative process and wireframing session",
  },

  services: [
    {
      title: "Brand & identity",
      description:
        "Positioning, visual systems, and guidelines that make every touchpoint feel unmistakably yours.",
      icon: "◆",
    },
    {
      title: "Product & web design",
      description:
        "UX flows, UI kits, and motion-ready specs built for conversion and long-term maintainability.",
      icon: "◇",
    },
    {
      title: "Full-stack development",
      description:
        "Fast, accessible frontends and robust backends — performance budgets, SEO, and analytics baked in.",
      icon: "◎",
    },
    {
      title: "Growth & content",
      description:
        "Landing experiments, funnel copy, and ongoing optimisation so traffic turns into qualified leads.",
      icon: "✦",
    },
  ],

  gallery: [
    { src: "images/img1.jpg", caption: "Brand rollout — digital + print" },
    { src: "images/img2.jpg", caption: "Product UI — fintech dashboard" },
    { src: "images/hero-desktop.jpg", caption: "Campaign landing — hero system" },
    { src: "images/hero-mobile.jpg", caption: "Mobile-first commerce flow" },
  ],

  testimonials: [
    {
      quote:
        "They elevated our entire digital presence in eight weeks. Leads doubled and our team finally has a site they’re proud to share.",
      name: "Priya Nair",
      role: "CMO, Northwind Labs",
    },
    {
      quote:
        "Ridiculously organised, brutally honest on scope, and the craft is obvious. This is what a premium agency feels like.",
      name: "Rahul Verma",
      role: "Founder, Slate Mobility",
    },
    {
      quote:
        "From workshop to launch, every milestone was clear. The site loads fast, ranks better, and customers actually comment on the design.",
      name: "Ananya Desai",
      role: "Director, Harbor & Co.",
    },
  ],

  cta: {
    heading: "Ready to look like the category leader you already are?",
    subtext: "Tell us about your goals — we’ll reply within one business day with next steps.",
    buttonText: "Book a strategy call",
    buttonHref: "#contact",
  },

  /** Used by the contact form “Send message” action (mailto). Leave blank to show a hint instead. */
  contactEmail: "hello@apexmeridian.example",

  contact: {
    heading: "Contact",
    subheading: "New projects, partnerships, or press — we’d love to hear from you.",
    formSubmitLabel: "Send message",
    labels: {
      name: "Name",
      email: "Email",
      message: "Message",
    },
  },

  footer: {
    note: "© {year} {name}. Crafted with precision.",
    nav: [
      { label: "Services", href: "#services" },
      { label: "Work", href: "#gallery" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" },
    ],
  },

  nav: {
    links: [
      { label: "Services", href: "#services" },
      { label: "Work", href: "#gallery" },
      { label: "About", href: "#about" },
      { label: "Stories", href: "#testimonials" },
      { label: "Contact", href: "#contact" },
    ],
  },

  floating: {
    showCall: true,
    callLabel: "Call now",
    whatsappLabel: "WhatsApp",
    whatsappMessage: "Hi, I’d like to discuss a project with Apex Meridian Studios.",
  },
};
