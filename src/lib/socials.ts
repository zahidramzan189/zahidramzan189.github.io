import { Mail, Phone } from "lucide-react";
import { site } from "@/config/site";
import { FiverrIcon, GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/ui/BrandIcons";

export type Social = { href: string; label: string; value: string; Icon: typeof Mail };

export function getSocials(): Social[] {
  return [
    site.links.email && { href: `mailto:${site.links.email}`, label: "Email", value: site.links.email, Icon: Mail },
    site.links.whatsapp && { href: `${site.links.whatsapp}?text=${encodeURIComponent("Hi Zahid, I saw your portfolio and would like to talk.")}`, label: "WhatsApp", value: site.links.phone, Icon: WhatsappIcon },
    site.links.phone && { href: `tel:${site.links.phone.replace(/\s/g, "")}`, label: "Phone", value: site.links.phone, Icon: Phone },
    site.links.linkedin && { href: site.links.linkedin, label: "LinkedIn", value: "Connect with me", Icon: LinkedinIcon },
    site.links.github && { href: site.links.github, label: "GitHub", value: "github.com/zahidramzan189", Icon: GithubIcon },
    site.links.fiverr && { href: site.links.fiverr, label: "Fiverr", value: "Hire me for a project", Icon: FiverrIcon },
  ].filter(Boolean) as Social[];
}
