import type { Metadata } from "next";
import Script from "next/script";
import { AppProvider } from "@/components/app-provider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://portafolio-chi-ivory.vercel.app",
  ),
  title: {
    default: "Leiver Lazo · Full-stack developer",
    template: "%s · Leiver Lazo",
  },
  description:
    "Full-stack developer from El Oro, Ecuador building web and mobile platforms on TypeScript, Node and PostgreSQL.",
  keywords: [
    "Leiver Lazo",
    "full-stack developer",
    "NestJS",
    "Next.js",
    "React",
    "PostgreSQL",
    "Ecuador",
  ],
  openGraph: {
    title: "Leiver Lazo · Full-stack developer",
    description:
      "Full-stack developer from El Oro, Ecuador building web and mobile platforms on TypeScript, Node and PostgreSQL.",
    type: "website",
    locale: "es_EC",
    siteName: "Leiver Lazo",
  },
  twitter: {
    card: "summary_large_image",
    title: "Leiver Lazo · Full-stack developer",
    description:
      "Full-stack developer from El Oro, Ecuador building web and mobile platforms on TypeScript, Node and PostgreSQL.",
  },
};

const themeScript = `
try {
  var stored = localStorage.getItem("theme");
  var theme = stored === "dark" || stored === "light"
    ? stored
    : "light";
  document.documentElement.classList.toggle("dark", theme === "dark");
} catch (e) {}
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {themeScript}
        </Script>
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <a id="top" className="sr-only" />
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
