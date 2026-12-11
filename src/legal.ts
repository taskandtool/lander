// The privacy policy and terms the footer links to: the business's own, word for word.
export type LegalBlock = { t: "h2" | "p"; text: string } | { t: "ul"; items: string[] };
export type LegalPage = { title: string; blocks: LegalBlock[] };

export const LEGAL: Record<"privacy" | "terms", LegalPage> = {
  privacy: {
    title: "Privacy",
    blocks: [
      { t: "p", text: "Harborline Auto Detailing collects only what you give us on this site, and uses it only to quote and book your detail." },
      { t: "h2", text: "What we collect" },
      { t: "ul", items: ["Your name, email and phone number", "Your ZIP code, your vehicle and the detail you chose", "The ad that brought you here"] },
      { t: "h2", text: "How we use it" },
      { t: "p", text: "We call, email or text you about your request. We never sell or rent your details." },
      { t: "h2", text: "Your choices" },
      { t: "p", text: "Reply STOP to any text to end texts. Call (555) 555-0100 and we delete your details within 30 days." },
    ],
  },
  terms: {
    title: "Terms",
    blocks: [
      { t: "p", text: "These terms cover the calls and texts Harborline Auto Detailing sends about your request." },
      { t: "h2", text: "Calls and texts" },
      { t: "p", text: "Ticking the box on the form lets us call or text the number you gave about your request. It is optional and you can book without it. Message and data rates may apply." },
      { t: "h2", text: "Stopping" },
      { t: "p", text: "Reply STOP to any text to end texts. Reply HELP for help." },
      { t: "h2", text: "Your details" },
      { t: "p", text: "We handle your details as set out in the Privacy Policy." },
    ],
  },
};
