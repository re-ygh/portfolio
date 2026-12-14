import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import { siteUrl } from "./site";
import "./globals.css";
import { vazirmatnVariable } from "next-persian-fonts/vazirmatn-variable";

const spaceGrotesk = localFont({
  src: "../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-latin",
  weight: "400 700",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  twitter: { card: "summary_large_image" },
  title: "Reza Yaghoubi",
  description:
    "Software Engineer & Full-Stack Developer. Building thoughtful digital products from idea to production.",
  openGraph: {
    title: "Reza Yaghoubi",
    description:
      "Software engineer and full-stack developer. Explore my projects and engineering case studies.",
    type: "website",
    url: "/",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${vazirmatnVariable.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Script id="reset-scroll-on-reload" strategy="beforeInteractive">
          {`(() => {
        const navigation = performance.getEntriesByType("navigation")[0];
        if (!navigation || navigation.type !== "reload") return;

        const previousRestoration = history.scrollRestoration;
        history.scrollRestoration = "manual";

        const root = document.documentElement;
        const previousBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = "auto";
        window.scrollTo(0, 0);
        root.scrollTop = 0;
        if (document.body) document.body.scrollTop = 0;

        requestAnimationFrame(() => {
          root.style.scrollBehavior = previousBehavior;
        });

        window.addEventListener("pagehide", () => {
          history.scrollRestoration = previousRestoration;
        }, { once: true });
      })();`}
        </Script>
        {children}
      </body>
    </html>
  );
}
