import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Suryansh Sharma | Portfolio",
  description: "Cybersecurity Enthusiast, Developer and Creator",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}