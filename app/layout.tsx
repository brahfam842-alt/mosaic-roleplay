import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Mosaic — AI Character Roleplay", description: "Discover original AI characters and create your own stories." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}