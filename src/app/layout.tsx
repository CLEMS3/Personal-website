import type { Metadata, Viewport } from "next";
import "@fontsource-variable/ibm-plex-sans";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";

const description =
  "Clément Chapard, cybersecurity & AI trust engineer: LLM red-teaming, privacy-preserving machine learning, applied cryptography and OT security. Illinois Tech (MAS Cybersecurity) and INSA Lyon.";

export const metadata: Metadata = {
  metadataBase: new URL("https://clement.chapard.com"),
  title: "Clément Chapard · Cybersecurity & AI trust engineer",
  description,
  openGraph: {
    title: "Clément Chapard · Cybersecurity & AI trust engineer",
    description,
    url: "https://clement.chapard.com",
    siteName: "Clément Chapard",
    type: "profile",
  },
  twitter: { card: "summary" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#f5f7fa",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
