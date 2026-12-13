import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Reza Yaghoubi — Software Engineer",
  description: "Software Engineer & Full-Stack Developer. Building thoughtful digital products from idea to production.",
  metadataBase: new URL("https://reza-yaghoubi.vercel.app"),
  openGraph: { title: "Reza Yaghoubi — Software Engineer", description: "Building digital experiences that make an impact.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
