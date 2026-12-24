/** Scripted conversations for the sample assistant in the hero. No real business or AI call. */
export type DemoTurn = { ask: string; reply: string; steps: string[] };
export type DemoBusiness = { id: string; label: string; greeting: string; turns: DemoTurn[] };

export const businesses: DemoBusiness[] = [
  {
    id: "car-rental",
    label: "Car rental",
    greeting: "Hi, this is the booking assistant. How can I help?",
    turns: [
      {
        ask: "Do you have an automatic for Saturday?",
        reply: "Yes, two automatics are free on Saturday: a compact and a family SUV. Which one suits you, and what time is pick-up?",
        steps: ["Understood the date and the car type", "Checked the booking calendar", "Offered only cars that are free"],
      },
      {
        ask: "What do I need to bring?",
        reply: "Your driving licence, a photo ID and the card you'll pay with. Would you like the list by email too?",
        steps: ["Found the answer in the rental terms", "Offered a follow-up by email"],
      },
      {
        ask: "I scratched the car. What now?",
        reply: "Thanks for telling us. I'm passing this to a team member now, and they'll call you on this number.",
        steps: ["Spotted a problem a person should handle", "Alerted the team with the full chat", "Stopped giving automatic answers"],
      },
    ],
  },
  {
    id: "property",
    label: "Property agency",
    greeting: "Hello, I can help you find a place or book a viewing.",
    turns: [
      {
        ask: "Any 2-bed flats near the station?",
        reply: "There are three within a ten-minute walk. Tell me your budget and move-in date and I'll send the closest match first.",
        steps: ["Searched the current listings", "Asked the two questions an agent would ask"],
      },
      {
        ask: "Can I see one on Thursday?",
        reply: "Thursday at 4:30 or 5:15 is open. Pick one and I'll book it and send you the address.",
        steps: ["Checked the agent's calendar", "Offered two free times", "Saved the lead with its details"],
      },
      {
        ask: "Would they accept a lower price?",
        reply: "That's one for the agent. I've sent them your question and your number so they can call you.",
        steps: ["Recognised a negotiation", "Handed it to the agent with context"],
      },
    ],
  },
  {
    id: "store",
    label: "Online store",
    greeting: "Hi, ask me about an order, delivery or a product.",
    turns: [
      {
        ask: "Where is my order?",
        reply: "Send me your order number and I'll check it now. It's in the confirmation email, starting with a #.",
        steps: ["Understood it's a delivery question", "Asked for the one missing detail"],
      },
      {
        ask: "Will this fit a 13-inch laptop?",
        reply: "Yes. The sleeve takes laptops up to 13.6 inches. If yours has a thick case on it, take it off first.",
        steps: ["Read the product's measurements", "Answered from the product page only"],
      },
      {
        ask: "I want a refund.",
        reply: "I can start that for you. Tell me the order number and what went wrong, and a team member will approve it.",
        steps: ["Collected the details for the request", "Left the money decision to a person"],
      },
    ],
  },
];
