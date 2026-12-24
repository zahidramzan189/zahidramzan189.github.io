export type Service = { problem: string; name: string; detail: string };

/** Order matters: put the service you most want to sell first. */
export const services: Service[] = [
  {
    problem: "The same questions arrive all day",
    name: "AI assistant for your website or WhatsApp",
    detail: "It answers from your own prices, policies and pages, takes the customer's details, and passes anything difficult to you.",
  },
  {
    problem: "Someone types invoices into a spreadsheet",
    name: "Document and photo reading",
    detail: "Invoices, forms, receipts and scans go in. Clean rows come out in your sheet or system, with doubtful values marked for checking.",
  },
  {
    problem: "Leads sit for hours before a reply",
    name: "Follow-up and admin automation",
    detail: "New enquiries are sorted, answered, logged and assigned. Your email, calendar and spreadsheets stop needing copy and paste.",
  },
  {
    problem: "Nobody can find the right file",
    name: "Search across your own documents",
    detail: "Staff ask a question in plain words and get an answer with a link to the page it came from.",
  },
  {
    problem: "Stock and staffing run on guesswork",
    name: "Forecasts and risk scores",
    detail: "A model trained on your past records estimates demand, late payments or unusual activity, and shows how accurate it was on past data.",
  },
  {
    problem: "No off-the-shelf tool fits",
    name: "A custom web app with AI inside",
    detail: "Logins, dashboard, database and the AI part, built as one product and put online for your team or customers.",
  },
];

export const steps = [
  { title: "Tell me the task", text: "Send a message or book a short call. You describe the work in normal words. The first conversation is free." },
  { title: "Get a written plan", text: "I send what I'll build, what it costs, how long it takes and what I need from you. You decide with no pressure." },
  { title: "Test the first version", text: "We start with one task and your real examples. You use it, tell me what's wrong, and I fix it." },
  { title: "Go live and keep it", text: "I put it online, show your team how it works, and hand over the code and the accounts." },
];

export const faqs = [
  { q: "Do I need to understand AI?", a: "No. You need to know how your business does the task today. I'll ask questions about that and explain every choice in plain words." },
  { q: "What will it cost?", a: "It depends on the task, so I quote after our first conversation. You'll see the build price and the expected monthly running costs, such as hosting and AI usage, before any work starts." },
  { q: "What if the AI gives a wrong answer?", a: "AI can make mistakes, so the system is built around that. It answers from your approved information, says when it doesn't know, and sends refunds, complaints and other sensitive matters to a person." },
  { q: "What happens to our data?", a: "Before building, we agree which data is needed, where it's stored and which AI provider processes it. I can sign your confidentiality agreement first." },
  { q: "Can you work with our current tools?", a: "Usually, if the tool has an API or can export files. Tell me what you use and I'll check before you commit to anything." },
  { q: "How do we work together from different countries?", a: "I work remotely from Pakistan (UTC+5). We agree a regular time for calls, and you get written updates in between." },
];
