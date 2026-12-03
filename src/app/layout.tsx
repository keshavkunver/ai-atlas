import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "AI Atlas — Explore the infrastructure of intelligence",
  description:
    "An interactive scientific atlas connecting AI infrastructure, accelerators, transformers and mathematics. Explore locally without API keys.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
