import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DJ VAN HARDEN | UNDERGROUND DNA",
  description: "DJ VAN HARDEN — Underground DNA. No compromise. Just the sound.",
  applicationName: "DJ VAN HARDEN",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
