import type { Metadata } from "next";
import "./globals.css";
import { rooyin } from "next-persian-fonts/rooyin";
import { vazirmatnVariable } from "next-persian-fonts/vazirmatn-variable";

export const metadata: Metadata = {
  title: "Reza Yaghoubi — Software Engineer",
  description: "Software Engineer & Full-Stack Developer. Building thoughtful digital products from idea to production.",
  openGraph: { title: "Reza Yaghoubi — Software Engineer", description: "Building digital experiences that make an impact.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${rooyin.variable} ${vazirmatnVariable.variable}`} suppressHydrationWarning><body>{children}</body></html>;
}
