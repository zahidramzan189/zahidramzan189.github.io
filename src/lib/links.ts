import { site } from "@/config/site";

/** Opens a WhatsApp chat with the message already typed. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Opens the visitor's email app with the message already typed. */
export function emailLink(subject: string, body: string): string {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const defaultMessage = "Hi Zahid, I found your website. I'd like help with ";
