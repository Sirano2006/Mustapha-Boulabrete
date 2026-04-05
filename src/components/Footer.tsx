import { Linkedin, Instagram, Facebook } from "lucide-react";

const socials = [
  { icon: Linkedin, href: "https://linkedin.com/in/boulabrete", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/mustaphaboulabrete01/", label: "Instagram" },
  { icon: Facebook, href: "https://www.facebook.com/mustapha.boulabrete", label: "Facebook" },
];

const Footer = () => (
  <footer className="border-t border-border">
    <div className="max-w-6xl mx-auto px-6 py-10 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="text-center md:text-left">
        <p className="font-display text-sm font-600 text-foreground">Mustapha Boulabrete</p>
        <p className="text-xs text-muted-foreground mt-1">© 2026 All rights reserved. Website created by Riad Lahmaich</p>
      </div>
      <div className="flex items-center gap-3">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-primary/40 hover:bg-primary/5 transition-all duration-300 group"
          >
            <s.icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
