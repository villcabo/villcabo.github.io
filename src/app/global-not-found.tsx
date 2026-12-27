import "@/app/globals.css";
import type { Metadata } from "next";
import { CONTENT } from "@/content";
import { PROFILE } from "@/content/profile";
import { fontClasses } from "@/lib/fonts";

const { es, en } = CONTENT;

export const metadata: Metadata = {
  title: `${es.notFound.title} | ${PROFILE.name}`,
  robots: { index: false },
};

export default function NotFound() {
  return (
    <html lang="es" className={fontClasses}>
      <body>
        <main className="lost">
          <h1>{es.notFound.title}</h1>
          <p>{es.notFound.text}</p>
          <a className="button" href="/">
            {es.notFound.back}
          </a>
          <p lang="en">
            {en.notFound.title}. <a href="/en/">{en.notFound.back}</a>
          </p>
        </main>
      </body>
    </html>
  );
}
