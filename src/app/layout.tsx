import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import { profile } from "@/content/site";
import "./globals.css";

const mona = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], display: "swap" });

const description = `${profile.now} ${profile.line}`;
export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: { default: `${profile.name}, software developer`, template: `%s | ${profile.name}` },
  description,
  alternates: { canonical: "/" },
  openGraph: { title: profile.name, description, url: profile.url, type: "website" },
};
export const viewport: Viewport = { themeColor: "#0A1440" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={mona.className}>{children}</body>
    </html>
  );
}
