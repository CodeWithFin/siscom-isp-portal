/** Verbatim marketing copy from the SISCOM ISP Growth HTML brief. */

export const HERO = {
  kick: "SISCOM Technology · for ISPs in Kenya",
  titleBefore: "Great ",
  titleNeon: "Wi-Fi",
  titleMid: " starts with ",
  titlePink: "great infrastructure.",
  lede: "Lease or lease-to-own the infrastructure your network runs on, partner with us on new zones, and run it all on WASP billing.",
  ctaPrimary: "See featured ISP deals",
  ctaSecondary: "Request a call",
  tag1Title: "1–10 Gbps",
  tag1Sub: "upstream via Netco",
  tag2Title: "Lease or own",
  tag2Sub: "terms from 12 to 36 months",
} as const;

export const QUICK_START = [
  {
    id: "infra",
    title: "Digital Infrastructure",
    sub: "Lease or lease to own",
    href: "#infrastructure",
    kind: "link" as const,
  },
  {
    id: "partner",
    title: "Partner on a new zone",
    sub: "Joint venture with SISCOM",
    href: "#partner",
    kind: "request" as const,
    request: "partner" as const,
  },
  {
    id: "infratech",
    title: "Infratech",
    sub: "Billing, transit, ASN, licensing",
    href: "#infratech",
    kind: "link" as const,
  },
  {
    id: "capital",
    title: "Capital",
    sub: "Working capital via Mkash",
    href: "#mkash",
    kind: "link" as const,
  },
] as const;

export const GROW = {
  eyebrow: "Why SISCOM",
  title: "Grow your users. Scale your network. The simple way.",
  lede: "Pick where you want to grow. We bring the infrastructure, the billing and the partnership to get you there.",
  cards: [
    {
      title: "Connect more businesses",
      body: "Dark fibre and L2 links, IP transit from 1 to 10 Gbps, and your own ASN and IP space.",
      href: "#infrastructure",
      cta: "See what you need →",
    },
    {
      title: "Connect more homes",
      body: "FTTH on KPLC poles, OLTs and CPEs, with PPPoE plans billed on WASP.",
      href: "#infrastructure",
      cta: "See what you need →",
    },
    {
      title: "Scale your hotspots",
      body: "Sector radios on towerco sites, access points and hotspot billing on WASP.",
      href: "#infrastructure",
      cta: "See what you need →",
    },
    {
      title: "Enter new regions",
      body: "Towers, pole attachment and colocation outside Nairobi, or a joint venture with SISCOM.",
      href: "#partner",
      cta: "See what you need →",
    },
  ],
} as const;

export const APPROACH = {
  eyebrow: "Two ways to work with SISCOM",
  title: "Lease what you need. Partner where you want to grow.",
  lease: {
    label: "Digital Infrastructure",
    title: "Lease or lease to own",
    meta: "Run it now. Pay monthly.",
    body: "The core and last-mile infrastructure your network runs on, from SISCOM Technology, on lease or lease-to-own terms of 12 to 36 months.",
    items: [
      "Data centre colocation",
      "Towerco",
      "KPLC pole attachment",
      "Dark fibre and L2",
      "Network nodes",
      "Lease or lease to own",
    ],
    primary: "Shop ISP deals",
    secondary: "Open my cart",
  },
  partner: {
    label: "Partner",
    title: "Partner with us on new zones",
    meta: "Joint venture. Scale together.",
    body: "A joint venture for new zones: universities and new hotspots. Partner with SISCOM and scale.",
    primary: "Partner with us",
    secondary: "See the case study",
  },
} as const;

export const INFRA = {
  eyebrow: "Digital Infrastructure · featured ISP deals",
  title: "Everything your network runs on.",
  note: "Every deal is leased or leased-to-own from SISCOM Technology over 12 to 36 months. Add what you need to your cart, then request a call for your quote.",
  helperTitle: "Not sure what you need?",
  helperWho: "SISCOM associates",
  helperBody:
    "Tell us about your network and an associate will plan the build with you.",
  helperCta: "Request a call",
  priceLabel: "Lease or lease to own",
  priceValue: "Quoted after review",
  addCta: "Add to cart",
} as const;

const MEDIA = "https://www.siscom.tech/partners/videos";

export const PORTFOLIO = {
  title: "Portfolio highlights",
  items: [
    {
      name: "Paix",
      body: "is a carrier-neutral data centre operator providing Tier III colocation facilities across Africa. Siscom partners with PAIX to deliver co-location, connectivity and digital infrastructure.",
      tags: ["Data Centre", "Tier III", "Colocation partner"],
      image: "/partners/paix-poster.jpg",
      imageAlt: "PAIX data centre facility briefing with Siscom team",
      caption: "Africa's carrier-neutral data centre backbone",
      video: `${MEDIA}/paix.mp4`,
    },
    {
      name: "NETCO",
      body: "is an internet service provider connecting homes, businesses and campuses. Siscom financed its colocation at PAIX, its ASN, cross-connectivity and Cisco equipment.",
      tags: ["ISP", "PAIX · Tier III", "EduConnect partner"],
      image: "/partners/navon-poster.jpg",
      imageAlt: "NETCO video thumbnail",
      caption: "Connecting campuses from PAIX to the last mile",
      video: `${MEDIA}/navon.mp4`,
    },
    {
      name: "Lyrid",
      body: "is a next-generation multi-cloud PaaS that automates deployment, Kubernetes, managed databases and storage. Siscom co-locates Lyrid's infrastructure at Tier III facilities in Kenya.",
      tags: ["Cloud PaaS", "Tier III", "Nairobi · Kenya"],
      image: "/partners/lyrid-poster.jpg",
      imageAlt: "Lyrid cloud platform video thumbnail",
      caption: "Next-generation cloud infrastructure, Nairobi-based",
      video: `${MEDIA}/lyrid.mp4`,
    },
  ],
} as const;

export const WASP = {
  eyebrow: "WASP, built by SISCOM",
  title: "Billing built for small ISPs.",
  body: "Subscribers, plans, hotspot and PPPoE, invoices and reminders, with access to a payment partner who invests in your growth. Start with up to 3 months free.",
  price: "Up to 3 months free",
  afterTrial:
    "Transparent, predictable pricing after the trial: KES 10 per PPPoE subscriber a month · 5% fixed, of hotspot revenue",
  cta: "Request a demo",
  tiles: [
    {
      title: "Subscribers and plans",
      body: "PPPoE, hotspot, vouchers, speed tiers",
    },
    {
      title: "Payment partner",
      body: "Access a partner who invests in your growth",
    },
    {
      title: "Reminders and suspensions",
      body: "Fewer missed payments, less churn",
    },
    {
      title: "Reports",
      body: "Revenue, churn and subscribers at a glance",
    },
  ],
} as const;

export const INFRATECH = {
  eyebrow: "Infratech",
  title: "Billing, transit and the paperwork, handled.",
  lede: "Start on WASP, then add the services that get you licensed, routed and connected.",
  items: [
    {
      title: "ASN and IP space",
      body: "Your own AS number and IPv4 and IPv6 blocks, with the AFRINIC paperwork handled.",
      cta: "Request a call" as const,
      request: "infratech" as const,
      preset: "ASN and IP space",
    },
    {
      title: "Billing",
      body: "WASP for hotspot, PPPoE and vouchers. KES 10 per PPPoE subscriber, 5% of hotspot revenue.",
      cta: "Request a demo" as const,
      request: "demo" as const,
      preset: "",
    },
    {
      title: "IP transit",
      body: "Upstream from 1 to 10 Gbps via Netco, handed off at partner data centres.",
      cta: "Request a call" as const,
      request: "infratech" as const,
      preset: "IP transit",
    },
    {
      title: "CA licensing",
      body: "Help choosing and applying for the right Communications Authority licence.",
      cta: "Request a call" as const,
      request: "infratech" as const,
      preset: "CA licensing",
    },
    {
      title: "TESPOK membership",
      body: "Support joining TESPOK, Kenya's association of technology service providers.",
      cta: "Request a call" as const,
      request: "infratech" as const,
      preset: "TESPOK membership",
    },
  ],
} as const;

export const EVENTS_2027 = {
  eyebrow: "SISCOM events",
  title: "SISCOM ISP meetups, every month in 2027.",
  lede: "Meet other ISP owners, see the infrastructure up close and talk to our team. We start at PAIX Data Centres on 26 January.",
  items: [
    {
      m: "Jan",
      when: "Tue 26 Jan 2027",
      place: "PAIX Data Centres",
      status: "Confirmed",
      on: true,
    },
    {
      m: "Feb",
      when: "Date to be announced",
      place: "Nyeri",
      status: "Location confirmed",
      on: false,
    },
    {
      m: "Mar",
      when: "Date to be announced",
      place: "Kajiado County",
      status: "Location confirmed",
      on: false,
    },
    ...(["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const).map(
      (m) => ({
        m,
        when: "Date to be announced",
        place: "Venue to be announced",
        status: "Coming soon",
        on: false,
      }),
    ),
  ],
} as const;

export const MKASH = {
  eyebrow: "Capital · through our partner Mkash",
  title: "Need working capital? Apply through Mkash.",
  body: "Mkash, a regulated digital credit provider, offers ISPs working capital of KES 100,000 to KES 10,000,000, assessed on six months of M-Pesa statements. You apply and Mkash processes your application.",
  cta: "Continue to Mkash",
  disclaimerTitle: "Disclaimer",
  disclaimer:
    "SISCOM Technology does not lend. All lending products, including working capital, are applied for and processed through Mkash, a regulated digital credit provider, and are subject to Mkash's terms, verification and approval. By proceeding, you agree to Mkash's terms and conditions.",
} as const;

export const HOW = {
  eyebrow: "How it works",
  title: "From cart to live network in four steps.",
  lede: "No collateral needed. You lease what you use and pay monthly.",
  steps: [
    {
      n: "1",
      t: "Choose",
      d: "Add infrastructure to your cart, or bring us a new zone to partner on.",
      icon: "choose" as const,
    },
    {
      n: "2",
      t: "Configure",
      d: "Tell us quantities, sites and capacity, and pick lease or lease to own over 12 to 36 months.",
      icon: "configure" as const,
    },
    {
      n: "3",
      t: "Request a call",
      d: "A SISCOM associate calls you, confirms your sites and sends a written quote.",
      icon: "score" as const,
    },
    {
      n: "4",
      t: "Go live",
      d: "We deploy, you bill on WASP, and you pay your lease monthly.",
      icon: "grow" as const,
    },
  ],
} as const;

export const NEWS = {
  eyebrow: "News and campaigns",
  title: "What's changing for small ISPs.",
  items: [
    {
      tag: "Compliance · 30 November 2026",
      title: "Kenya Power orders unauthorised cables off its poles",
      body: "Only authorised, licensed routes stay up. Our pole colocation service handles the permits and moves your fibre onto a managed strand.",
      cta: "Read the report →",
      href: "#infrastructure",
    },
    {
      tag: "Licensing · 2026",
      title: "A cheaper licence for micro ISPs",
      body: "The Communications Authority's Micro Network and Service Provider licence covers one county. We help you apply as part of onboarding.",
      cta: "See the licence terms →",
      href: "#infratech",
    },
    {
      tag: "Product",
      title: "Try WASP billing free for up to 3 months",
      body: "Hotspot, PPPoE and vouchers on one dashboard. Transparent pricing after the trial: KES 10 per PPPoE subscriber, 5% of hotspot revenue.",
      cta: "Explore WASP →",
      href: "#wasp",
    },
  ],
} as const;

export const FAQ = {
  eyebrow: "Frequently asked questions",
  title: "Answers before you start.",
  lede: "Still stuck? Tell us what you need below and we'll point you to the right step.",
  items: [
    {
      q: "What is the difference between lease and lease to own?",
      a: "With a lease you use the infrastructure for the term and pay monthly. With lease to own, the equipment becomes yours at the end of the term. Both run 12 to 36 months and are agreed in writing with SISCOM Technology.",
    },
    {
      q: "How are lease payments made?",
      a: "Monthly, on the dates in your lease agreement with SISCOM Technology.",
    },
    {
      q: "How does partnering on a new zone work?",
      a: "As a joint venture for universities and new hotspots, like our rollout with Netco at the Cooperative University. Request a partner call to start.",
    },
    {
      q: "How long is the WASP trial?",
      a: "Up to 3 months free. After that, pricing is transparent and predictable: KES 10 per PPPoE subscriber a month and a fixed 5% of hotspot revenue. Request a demo and we'll set it up on your own plans.",
    },
    {
      q: "Does SISCOM lend money?",
      a: "No. SISCOM Technology leases infrastructure. All lending products, including working capital, are applied for and processed through Mkash, a regulated digital credit provider, under Mkash's own terms.",
    },
    {
      q: "Do I need a Communications Authority licence?",
      a: "Yes, before deployment. If you don't have one yet, our infratech team helps you choose and apply for the right licence.",
    },
  ],
} as const;

export const CONTACT = {
  eyebrow: "Contact",
  title: "How can we help?",
  lede: "Step 1: pick a topic. Step 2: we show you exactly where to go.",
  topics: [
    {
      id: "infra",
      label: "Digital Infrastructure",
      href: "#infrastructure",
      hint: "Browse featured deals, add what you need to your cart, then request a call for a quote.",
    },
    {
      id: "partner",
      label: "Partnering on a new zone",
      request: "partner" as const,
      hint: "Tell us about your university or hotspot zone and we will call you about a joint venture.",
    },
    {
      id: "wasp",
      label: "WASP billing",
      request: "demo" as const,
      hint: "Request a WASP demo. Up to 3 months free when you start.",
    },
    {
      id: "infratech",
      label: "Infratech",
      request: "infratech" as const,
      hint: "ASN and IP space, IP transit, CA licensing or TESPOK membership.",
    },
    {
      id: "capital",
      label: "Capital (Mkash)",
      href: "#mkash",
      hint: "Working capital is applied for and processed through Mkash.",
    },
  ],
} as const;

export const UTIL = {
  requestCall: "Request a call",
  meetups: "ISP meetups 2027",
  tagline: "SISCOM Technology · Infrastructure for ISPs",
} as const;

export const NAV = {
  megaInfra: {
    label: "Digital Infrastructure",
    links: [
      {
        title: "Data centre colocation",
        sub: "Racks, power and cross-connects",
        href: "#infrastructure",
      },
      {
        title: "Towerco",
        sub: "Tower and rooftop space for your radios",
        href: "#infrastructure",
      },
      {
        title: "KPLC pole attachment",
        sub: "Aerial fibre on authorised routes",
        href: "#infrastructure",
      },
      {
        title: "Capacity and fibre",
        sub: "Dark fibre pairs and Layer 2 transport",
        href: "#infrastructure",
      },
      {
        title: "Network nodes",
        sub: "MikroTik, Juniper, Cisco and more",
        href: "#infrastructure",
      },
      {
        title: "Partner on a new zone",
        sub: "Joint ventures for universities and hotspots",
        href: "#partner",
      },
    ],
  },
  megaInfratech: {
    label: "Infratech",
    links: [
      { title: "WASP billing", sub: "Up to 3 months free", href: "#wasp" },
      {
        title: "IP transit",
        sub: "1 to 10 Gbps upstream",
        href: "#infratech",
      },
      {
        title: "ASN and IP space",
        sub: "Your own AS number and prefixes",
        href: "#infratech",
      },
      {
        title: "CA licensing and TESPOK",
        sub: "Get licensed and connected",
        href: "#infratech",
      },
    ],
  },
  links: [
    { label: "Siscom events", href: "/events" },
  ],
} as const;

export const FOOTER = {
  company: "SISCOM Technology Limited",
  address: "Nabui House, Westlands, Nairobi",
  columns: [
    {
      title: "Digital Infrastructure",
      links: [
        { label: "Data centre colocation", href: "#infrastructure" },
        { label: "Towerco", href: "#infrastructure" },
        { label: "KPLC pole attachment", href: "#infrastructure" },
        { label: "Dark fibre and L2", href: "#infrastructure" },
        { label: "Network nodes", href: "#infrastructure" },
      ],
    },
    {
      title: "Infratech",
      links: [
        { label: "WASP billing", href: "#wasp" },
        { label: "IP transit", href: "#infratech" },
        { label: "ASN and IP space", href: "#infratech" },
        { label: "CA licensing and TESPOK", href: "#infratech" },
      ],
    },
    {
      title: "Capital and more",
      links: [
        { label: "Capital (Mkash)", href: "/mkash" },
        { label: "Partner on a new zone", href: "#partner" },
        { label: "ISP meetups 2027", href: "/events" },
        { label: "FAQ", href: "#faq" },
        { label: "Contact", href: "#contact" },
      ],
    },
  ],
  disclaimer:
    "SISCOM Technology Limited provides infrastructure on lease and lease-to-own terms and does not lend. All lending products, including working capital, are applied for and processed through Mkash, a regulated digital credit provider, subject to Mkash's terms and approval.",
  privacy: "Privacy notice",
  terms: "Website terms",
} as const;

export const REQUEST_KINDS = {
  demo: {
    tag: "WASP demo",
    title: "Request a WASP demo",
    sub: "See WASP on your own plans and packages. Up to 3 months free when you start.",
    extra: {
      k: "subs",
      l: "Active subscribers",
      t: "number" as const,
      ph: "e.g. 300",
    },
    status: "Demo requested",
    submitLabel: "Request demo",
  },
  partner: {
    tag: "Partner with SISCOM",
    title: "Partner with us on a new zone",
    sub: "Tell us about your university or hotspot zone and we will call you about a joint venture.",
    extra: {
      k: "zone",
      l: "Zone or location",
      ph: "e.g. a campus, estate or town",
    },
    status: "Partner call requested",
    submitLabel: "Request a call",
  },
  infratech: {
    tag: "Infratech services",
    title: "Request infratech services",
    sub: "Pick the service you need and an associate will call you.",
    extra: {
      k: "service",
      l: "Service",
      o: [
        "ASN and IP space",
        "IP transit",
        "WASP billing",
        "CA licensing",
        "TESPOK membership",
      ],
    },
    status: "Call requested",
    submitLabel: "Request a call",
  },
  event: {
    tag: "SISCOM ISP meetups 2027",
    title: "Join a SISCOM ISP meetup",
    sub: "We confirm your seat, or tell you as soon as the date is set.",
    extra: {
      k: "event",
      l: "Meetup",
      o: EVENTS_2027.items.map((e) => `${e.m} 2027: ${e.place}`),
    },
    status: "Registered",
    submitLabel: "Register",
  },
  call: {
    tag: "Request a call",
    title: "Request a call",
    sub: "Tell us what you need and an associate will call you.",
    extra: {
      k: "topic",
      l: "Topic",
      o: [
        "Digital Infrastructure",
        "Partnering on a new zone",
        "WASP billing",
        "Infratech",
        "Capital (Mkash)",
        "Something else",
      ],
    },
    status: "Call requested",
    submitLabel: "Request a call",
  },
} as const;

export type RequestKind = keyof typeof REQUEST_KINDS;

export const CONSENT_DATA =
  "I agree that SISCOM Technology Limited may use the details I provide to respond to this request, prepare quotes and call me, in line with the privacy notice.";

export const PRIVACY_NOTICE = {
  intro:
    'SISCOM Technology Limited ("SISCOM", "we") is the data controller for the details you give us on this website. This notice explains what we collect and why, in line with the Kenya Data Protection Act, 2019.',
  sections: [
    {
      title: "What we collect",
      bullets: [
        "Your business details: ISP or business name, registration and CA licence numbers, county, subscriber numbers and billing system.",
        "Your contact details: name, phone number and email.",
        "What you ask for: lease items and terms, demo, partner, infratech, event or call requests, and any notes you add.",
        "For working capital only: the monthly totals of money received from the M-Pesa statements you choose to analyse.",
      ],
    },
    {
      title: "Why we use it",
      body: "To respond to your request, prepare quotes, call you, register you for events and, where you ask for working capital, pass your request to Mkash. We rely on your consent, which you give on each form, and on steps you ask us to take before entering a contract.",
    },
    {
      title: "On your device",
      body: "This website remembers your cart, your contact details and the reference numbers of your requests in your browser's storage, so you don't have to retype them and can check their status. Clearing your browser data removes them.",
    },
    {
      title: "Who we share it with",
      body: "Working capital requests, with the business details and monthly totals you submitted, are shared with Mkash, a regulated digital credit provider, which processes them under its own terms and privacy notice. We do not sell your data. Service providers that host this website and our systems process data for us under contract.",
    },
    {
      title: "How long we keep it",
      body: "For as long as we need it to deal with your request, and up to 24 months afterwards unless you become a customer, in which case our customer agreement applies.",
    },
    {
      title: "Your rights",
      body: "You can ask to see, correct or delete your data, object to its use, or withdraw consent at any time by contacting us. You can also complain to the Office of the Data Protection Commissioner.",
    },
  ],
} as const;

export const WEBSITE_TERMS = {
  intro:
    "This website is operated by SISCOM Technology Limited, Nairobi, Kenya.",
  sections: [
    {
      title: "Requests and quotes",
      body: "Submitting a request does not create a contract or commit you to pay. Prices, availability, lease and lease-to-own terms are confirmed only in a written agreement with SISCOM Technology.",
    },
    {
      title: "Working capital",
      body: "SISCOM Technology does not lend. All lending products, including working capital, are applied for and processed through Mkash, a regulated digital credit provider. Scores and amounts shown on this website are indicative; Mkash decides on every application and sets its own rates, fees and terms.",
    },
    {
      title: "Events",
      body: 'Event dates and venues marked "to be announced" may change. We confirm your seat by phone or email.',
    },
    {
      title: "Content",
      body: "We work to keep this website accurate, but information may change without notice. Links to other websites are provided for convenience; we are not responsible for their content.",
    },
  ],
} as const;
