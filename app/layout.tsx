import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Student Task Manager",
  description: "A modern full stack Next.js teaching demo for university students.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
