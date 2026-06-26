import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Physics with TypeScript",
  description: "A teaching skeleton: an AQA AS physics engine wired to a Next.js frontend.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
