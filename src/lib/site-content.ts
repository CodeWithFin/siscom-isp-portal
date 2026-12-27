/** Shared copy for the ISP Growth site: navigation, footer, request forms and legal text. */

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

export const UTIL = {
  requestCall: "Request a call",
  meetups: "ISP meetups 2027",
  tagline: "SISCOM Technology · Infrastructure for ISPs",
} as const;

export const NAV = {
  megaInfra: {
    label: "Digital Infrastructure",
    links: [
      { title: "Data centre colocation", sub: "Racks, power, cross-connects", href: "/#infra" },
      { title: "Towerco", sub: "Space for your radios", href: "/#infra" },
      { title: "KPLC pole attachment", sub: "Authorised aerial fibre", href: "/#infra" },
      { title: "Fibre: dark fibre and L2", sub: "Pairs and L2 transport", href: "/#infra" },
      { title: "Network nodes", sub: "MikroTik, Juniper, Cisco and more", href: "/#infra" },
      { title: "Partner on a new zone", sub: "Joint venture with SISCOM", href: "/#portfolio" },
    ],
  },
  megaInfratech: {
    label: "Infratech",
    links: [
      { title: "ISPHub billing", sub: "Up to 3 months free", href: "/#billing" },
      { title: "IP transit", sub: "1 to 10 Gbps upstream", href: "/#infratech" },
      { title: "ASN and IP space", sub: "Your own ASN and prefixes", href: "/#infratech" },
      { title: "CA licensing and TESPOK", sub: "Get licensed and connected", href: "/#infratech" },
    ],
  },
  links: [
    { label: "Capital", href: "/#capital" },
    { label: "ISPHub", href: "/#billing" },
    { label: "Events", href: "/#events" },
    { label: "Contact", href: "/#contact" },
  ],
} as const;

export const FOOTER = {
  company: "SISCOM Technology Limited",
  address: "Nabui House, Westlands, Nairobi",
  columns: [
    {
      title: "Digital Infrastructure",
      links: [
        { label: "Data centre colocation", href: "/#infra" },
        { label: "Towerco", href: "/#infra" },
        { label: "KPLC pole attachment", href: "/#infra" },
        { label: "Dark fibre and L2", href: "/#infra" },
        { label: "Network nodes", href: "/#infra" },
      ],
    },
    {
      title: "Infratech",
      links: [
        { label: "ISPHub billing", href: "/#billing" },
        { label: "IP transit", href: "/#infratech" },
        { label: "ASN and IP space", href: "/#infratech" },
        { label: "CA licensing and TESPOK", href: "/#infratech" },
      ],
    },
    {
      title: "Capital and more",
      links: [
        { label: "Capital (Mkash)", href: "/#capital" },
        { label: "Partner on a new zone", href: "/#portfolio" },
        { label: "ISP meetups 2027", href: "/#events" },
        { label: "FAQ", href: "/#faq" },
      ],
    },
  ],
  disclaimer:
    "SISCOM Technology leases infrastructure and does not lend. All lending products and working capital are applied for and processed through Mkash, a regulated digital credit provider.",
  privacy: "Privacy notice",
  terms: "Website terms",
} as const;

export const REQUEST_KINDS = {
  demo: {
    tag: "ISPHub demo",
    title: "Request a ISPHub demo",
    sub: "See ISPHub on your own plans and packages. Up to 3 months free when you start.",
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
        "ISPHub billing",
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
        "ISPHub billing",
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
