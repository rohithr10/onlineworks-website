/** All copy and business facts live here so content edits never touch components. */
export const site = {
  name: "OnlineWorks",
  /** Used for canonical and social URLs. Change it here if the live domain differs. */
  url: "https://onlineworks.in",
  title: "OnlineWorks | Be the business they find first",
  description:
    "Search, social and websites that help founders turn attention into enquiries.",
  phone: { label: "+91 98840 27000", href: "tel:+919884027000" },
  email: { label: "hello@onlineworks.in", href: "mailto:hello@onlineworks.in" },
} as const;

export const chapters = {
  found: {
    id: "get-found",
    title: "Get found",
    line: "Become visible to the right audience.",
    services: [
      { name: "Meta Campaigns", text: "Reach the right audience on Facebook and Instagram." },
      { name: "Google Ads Campaigns", text: "Show up when buyers are searching." },
    ],
  },
  trusted: {
    id: "get-trusted",
    title: "Get trusted",
    line: "Earn credibility with the people who matter.",
    services: [
      { name: "Content Marketing", text: "Useful content that earns attention." },
      { name: "Personal Branding", text: "Make the founder known and trusted." },
    ],
  },
  built: {
    id: "get-built",
    title: "Get built",
    line: "Give all that attention somewhere to go.",
    services: [
      { name: "Website Creation", text: "A clear site built to get enquiries." },
      { name: "Web App", text: "Custom tools for how you work." },
    ],
  },
} as const;

export type Chapter = (typeof chapters)[keyof typeof chapters];

export const serviceOptions = [
  "Meta Campaigns",
  "Google Ads Campaigns",
  "Content Marketing",
  "Personal Branding",
  "Website Creation",
  "Web App",
  "Other",
] as const;
