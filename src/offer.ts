// The example business the app starts with: Harborline Auto Detailing, a mobile car detailer in the made-up town of Alder
// Valley, with stock photos from Pexels. A real business replaces this file with its own words, proof and photos. Each
// campaign's page shares all of this and changes only its headline, its line under it and its photo.
const IMG = "/images/lander";
export const offer = {
  business: "Harborline Auto Detailing",
  logo: "",
  locations: [
    { name: "Main shop", street: "214 Mill Street", city: "Alder Valley" },
  ],
  /** Trust seals, each one the business really holds. */
  seals: [] as { src: string; alt: string }[],
  phone: "(555) 555-0100",
  phoneHref: "tel:+15555550100",
  rating: { score: "4.9", count: "1,240", where: "Google" },
  /** The big numbers, right under the hero. */
  numbers: [
    { value: "1,240", label: "Google reviews", mark: "google" },
    { value: "4.9", label: "Average rating", mark: "stars" },
    { value: "9,800", label: "Cars detailed" },
  ],
  checks: [
    "Love it or it's free",
    "Full detail from $185",
    "We bring the water and power",
    "9,800 cars detailed since 2014",
  ],
  /** The coupon: the offer in as few words as it takes, and one more reason. */
  coupon: { offer: "20% off your first detail", plus: "Plus a free headlight restoration" },
  guarantee: {
    badge: ["Happy", "or free"],
    title: "Love it or it's free",
    text: "Walk around your car with us before we leave. We fix anything you point to on the spot. If you still don't love it, you pay nothing.",
  },
  /** One line at the foot of every page, for what the headline can't say. */
  smallPrint: "20% off applies to your first detail and can't be combined with other offers. A full detail on an SUV, truck or van takes 3 hours.",
  /** The box under the phone field, unticked and optional, in the business's own words. What they agreed to is saved on the lead. */
  textConsent: "I agree that Harborline Auto Detailing may call or text me about my request. I am not required to give this authorization to buy anything. Message and data rates may apply. Reply STOP to opt out. See the Privacy Policy.",
  privacy: "/privacy",
  terms: "/terms",
  forms: { stepped: "estimate", allAtOnce: "estimate-now" },
  currency: "USD",
  /** On the form's own steps, in place of the coupon: a reminder, not a shout. */
  claiming: "You're claiming 20% off",
  /** The page after the form: the moment they're likeliest to call. */
  thanks: {
    title: "Want it done this week? Call now",
    call: "We answer 7am to 7pm, every day",
    next: "What happens next",
  },
  next: [
    { title: "We call you within 15 minutes", text: "7am to 7pm, every day" },
    { title: "We come to your home or office", text: "With our own water and power" },
    { title: "Your car looks new again", text: "Inside and out, in 2 hours" },
  ],
  formIntro: "Tell us what you need and we'll call you with your price.",
  servicesTitle: "Pick your detail",
  beforeAfterTitle: "The shine Alder Valley drivers get",
  /** `what` is the caption under the pair. In this example each "before" is its "after" in grey: a real business uses its own pairs. */
  beforeAfter: [
    { before: `${IMG}/before-1.jpg`, after: `${IMG}/after-1.jpg`, what: "Black paint brought back to a deep shine" },
    { before: `${IMG}/before-2.jpg`, after: `${IMG}/after-2.jpg`, what: "Dull paint polished to a mirror finish" },
    { before: `${IMG}/before-3.jpg`, after: `${IMG}/after-3.jpg`, what: "Faded red restored to showroom gloss" },
  ],
  /** Who this is for and what's wrong now: first after the numbers. */
  problem: {
    title: "Still seeing these after the car wash?",
    image: { src: `${IMG}/problem.jpg`, alt: "A parked car covered in fallen leaves and dirt" },
    items: ["Leaf stains and road film", "Swirl marks in the paint", "Crumbs in every seat", "That smell you can't place"],
    close: "We fix all four in one visit",
  },
  /** Who does the work and what backs it. */
  backing: {
    title: "Trained, insured detailers on every job",
    image: { src: `${IMG}/team.jpg`, alt: "Three detailers in work jackets and caps beside their van", width: 1300, height: 867 },
    items: [
      { title: "Our own employees", text: "Every detailer is on our payroll and background-checked" },
      { title: "Insured for $2 million", text: "Your car is covered from the moment we take the keys" },
      { title: "120 hours of training", text: "Each detailer trains for three weeks before working alone" },
      { title: "The same detailer every visit", text: "They know your car and how you like it" },
    ],
  },
  /** How they're different, in the owner's words. */
  different: {
    title: "A hand wash that never scratches your paint",
    lede: "Every car gets a foam pre-soak, a hand wash and a hand dry. Soft mitts are the only thing that touches your paint.",
    image: { src: `${IMG}/people.jpg`, alt: "A detailer rinsing a foam-covered car with a pressure washer", width: 1300, height: 867 },
    columns: [
      { title: "Outside", items: ["Foam pre-soak and hand wash", "Wheels, tires and arches", "Wax that beads water for 3 months"] },
      { title: "Inside", items: ["Every seat and carpet deep-cleaned", "Vents, cup holders and door pockets", "Streak-free glass and conditioned leather"] },
    ],
    close: "Your car is ready in 2 hours",
  },
  /** What they can have done. Each is a way into the form: `answer` is the first question's answer it gives. */
  services: [
    { title: "Exterior wash and wax", answer: "Exterior wash", text: "Foam, hand wash, wheels and a 3-month wax. From $89", image: { src: `${IMG}/wash.jpg`, alt: "A car covered in wash foam" } },
    { title: "Interior detail", answer: "Interior detail", text: "Seats, carpets, vents and glass cleaned by hand. From $129", image: { src: `${IMG}/interior.jpg`, alt: "Spotless red leather seats in a sports car" } },
    { title: "Ceramic paint protection", answer: "Paint protection", text: "A full polish and a coating that beads water for 2 years. From $399", image: { src: `${IMG}/coating.jpg`, alt: "A polisher working on a dark car's paint" } },
  ],
  reviews: [
    { quote: "Marcus got two years of dog hair out of my wagon in my driveway while I worked. It smells like the day I bought it.", name: "Dana R.", where: "Alder Valley" },
    { quote: "They polished the swirl marks out of my black truck. My neighbor asked if I'd had it repainted.", name: "Luis M.", where: "Millbrook" },
    { quote: "Booked on Monday, done on Wednesday at my office. $185 and it looks better than the dealership's detail.", name: "Priya S.", where: "Orchard Hill" },
    { quote: "I found one spot on the back seat during the walk-around. He fixed it in five minutes and thanked me for checking.", name: "Tom W.", where: "Fairmont" },
  ],
  /** `call` leads into the phone number, for an answer where talking would help. */
  faq: [
    { q: "How long does a detail take?", a: "A full detail takes 2 hours. An exterior wash and wax takes 45 minutes.", call: "For a time on your car, call" },
    { q: "Do I need to be there?", a: "No. Hand us the keys and go back to your day. We text you photos when your car is ready." },
    { q: "Do you come to my area?", a: "Yes. We cover Alder Valley, Millbrook, Orchard Hill and Fairmont. Enter your ZIP code in the form and we'll confirm your street.", call: "You can also call" },
  ],
  faqClose: "Have a question we missed? Call us",
};

export type Campaign = { path: string; headline: { before: string; accent: string; after?: string }; lede: string; hero: { image: string; alt: string }; /** The picture a link to this page shows when shared, 1200x630. */ share?: string };

const main: Omit<Campaign, "path"> = {
  headline: { before: "Get your car looking new", accent: "in your driveway", after: "in 2 hours" },
  lede: "We bring the water, the power and a trained detailer. You get your car back spotless inside and out.",
  hero: { image: `${IMG}/hero.jpg`, alt: "A detailer polishing the door of a black car" },
};

/** Lander 1, the stepped form; lander 2, the button down to the form. Each opens on the benefit. */
export const STEPPED: Campaign = { path: "/", ...main };
export const BUTTON: Campaign = { path: "/estimate", ...main };

/** Lander 3: the same page with a different promise, one address per ad campaign. */
export const CAMPAIGNS: Campaign[] = [
  {
    path: "/offer",
    headline: { before: "Get", accent: "20% off", after: "your first detail" },
    lede: "Book this month and your first full detail is $148 instead of $185, with a free headlight restoration.",
    hero: { image: `${IMG}/hero-offer.jpg`, alt: "A gloved hand running a polisher over a soapy car hood" },
  },
  {
    path: "/interior",
    headline: { before: "Get a spotless interior", accent: "without leaving home" },
    lede: "We clean every seat, carpet and vent in your driveway in 90 minutes. From $129.",
    hero: { image: `${IMG}/hero-full.jpg`, alt: "A detailer wiping a steering wheel with a cloth" },
  },
];

const icon = (name: string) => `/images/lander/${name}.svg`;
// Phone last, so the texting box under it ("the number provided above") sits right above the button.
const contact = [
  { name: "name", label: "Your name", type: "text", required: true, autocomplete: "name" },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone", type: "tel", required: true },
];
const SERVICES = ["Exterior wash", "Interior detail", "Full detail", "Paint protection"];

/** The two forms: saved by `npm run migrate` the first time, and edited as rows after that. */
export const FORMS = [
  {
    key: offer.forms.stepped,
    title: "Book your detail",
    submit_label: "Book my detail",
    follow_up: true,
    success_message: "Thanks! We'll call you within 15 minutes.",
    fields: [
      { name: "step_project", label: "What kind of wash do you want?", type: "page" },
      { name: "project", label: "What kind of wash do you want?", type: "radio", required: true, cards: true, options: SERVICES, option_images: { "Exterior wash": icon("wash"), "Interior detail": icon("interior"), "Full detail": icon("full"), "Paint protection": icon("coating") } },
      { name: "step_vehicle", label: "What are you driving?", type: "page" },
      { name: "vehicle", label: "What are you driving?", type: "radio", required: true, cards: true, options: ["Car", "SUV", "Truck", "Van"] },
      { name: "step_when", label: "When do you need it?", type: "page" },
      { name: "when", label: "When do you need it?", type: "radio", required: true, cards: true, options: ["This week", "This month", "Just looking for now"] },
      { name: "step_zip", label: "What's your ZIP code?", type: "page" },
      { name: "zip", label: "ZIP code", type: "text", required: true, autocomplete: "postal-code", help: "So we can check we serve your area." },
      { name: "step_contact", label: "Where should we reach you?", type: "page" },
      ...contact,
    ],
  },
  {
    key: offer.forms.allAtOnce,
    title: "Book your detail",
    submit_label: "Book my detail",
    follow_up: true,
    success_message: "Thanks! We'll call you within 15 minutes.",
    fields: [
      { name: "project", label: "What are you looking for?", type: "select", required: true, options: SERVICES },
      { name: "zip", label: "ZIP code", type: "text", required: true, autocomplete: "postal-code" },
      ...contact,
    ],
  },
];
