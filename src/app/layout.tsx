import type { Metadata, Viewport } from "next";
import "@fontsource-variable/schibsted-grotesk";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";

const description =
  "Clément Chapard, AI security engineer: automated LLM red-teaming, privacy-preserving machine learning and applied cryptography. Illinois Tech (MAS Cybersecurity) and INSA Lyon.";

export const metadata: Metadata = {
  metadataBase: new URL("https://clement.chapard.com"),
  title: "Clément Chapard · AI security engineer",
  description,
  openGraph: {
    title: "Clément Chapard · AI security engineer",
    description,
    url: "https://clement.chapard.com",
    siteName: "Clément Chapard",
    type: "profile",
  },
  twitter: { card: "summary" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#f2f3ee",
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
