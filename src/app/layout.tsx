import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DJ VAN HARDEN | UNDERGROUND DNA",
  description: "Official artist platform of DJ VAN HARDEN.",
  applicationName: "DJ VAN HARDEN",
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
