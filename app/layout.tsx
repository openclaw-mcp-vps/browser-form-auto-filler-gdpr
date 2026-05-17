import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FormShield – Auto-fill Forms, Stay GDPR Compliant",
  description: "Browser extension that fills forms using encrypted personal data stored locally. Privacy-first auto-fill for professionals."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2882dc84-b0cf-4241-905c-e73a1bbfa443"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
