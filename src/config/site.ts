/** The one file to edit for your name, links and main message. */
export const site = {
  name: "Zahid Ramzan",
  role: "AI engineer for small businesses",
  description:
    "Zahid Ramzan builds AI assistants, document readers and automations for small businesses. Tell him the task that takes too long and get a clear plan.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  portrait: "/images/portrait/portrait-profile.webp",
  email: "zahid.ramzan.engineer@gmail.com",
  phone: "+92 324 6346149",
  whatsapp: "923246346149",
  linkedin: "https://www.linkedin.com/in/zahid-ramzan-516513411/",
  location: "Bahawalpur, Pakistan",
} as const;
