import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Suryansh Sharma — Cybersecurity & Creative Developer",
  description:
    "Portfolio of Suryansh Sharma — cybersecurity enthusiast, developer and creator. Security tools, web apps and creative work.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
