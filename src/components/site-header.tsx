import { PROFILE } from "@/content/profile";
import type { Content, Lang } from "@/content/types";

interface SiteHeaderProps {
  nav: Content["nav"];
  otherLang: Content["otherLang"];
  otherLangCode: Lang;
}

export function SiteHeader({ nav, otherLang, otherLangCode }: SiteHeaderProps) {
  return (
    <header className="top">
      <a className="me" href="#home">
        <img src="/avatar-small.webp" alt="" width={42} height={42} />
        {PROFILE.name}
      </a>
      <nav aria-label={nav.label}>
        <a href="#career">{nav.career}</a>
        <a href="#ai">{nav.ai}</a>
        <a href="#projects">{nav.projects}</a>
        <a href="#contact">{nav.contact}</a>
      </nav>
      <a className="lang" href={otherLang.href} hrefLang={otherLangCode} lang={otherLangCode}>
        {otherLang.label}
      </a>
    </header>
  );
}
