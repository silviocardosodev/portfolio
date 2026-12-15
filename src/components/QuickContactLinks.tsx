import { Link2, Mail, MessageCircle, Phone } from "lucide-react";
import type { Locale } from "@/data/portfolio";

const directContact = {
  en: {
    href: "tel:+16698697790",
    icon: Phone,
    label: "Phone",
  },
  pt: {
    href: "https://wa.me/5511958060039",
    icon: MessageCircle,
    label: "WhatsApp",
  },
};

const getQuickLinks = (locale: Locale) => [
  {
    href: "mailto:silviocardos@hotmail.com",
    icon: Mail,
    label: "Email",
  },
  directContact[locale],
  {
    href: "https://www.linkedin.com/in/silviocardoso/",
    icon: Link2,
    label: "LinkedIn",
  },
];

export function QuickContactLinks({ locale }: { locale: Locale }) {
  return (
    <div className="quick-contact" aria-label="Contact links">
      {getQuickLinks(locale).map((item) => {
        const Icon = item.icon;
        const isExternal = item.href.startsWith("http");

        return (
          <a
            className="quick-contact__link"
            href={item.href}
            key={item.label}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noreferrer" : undefined}
          >
            <Icon size={15} aria-hidden="true" />
            <span className="quick-contact__label">{item.label}</span>
          </a>
        );
      })}
    </div>
  );
}
