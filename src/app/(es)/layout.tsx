import "@/app/globals.css";
import type { ReactNode } from "react";
import { fontClasses } from "@/lib/fonts";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("es");

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={fontClasses}>
      <body>{children}</body>
    </html>
  );
}
