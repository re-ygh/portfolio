import type { Lang } from "./copy";
import Script from "next/script";
import localFont from "next/font/local";
import { structuredData } from "./seo";
import "./globals.css";
import { vazirmatnVariable } from "next-persian-fonts/vazirmatn-variable";

const spaceGrotesk = localFont({
  src: "../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-latin",
  weight: "400 700",
  display: "swap",
  adjustFontFallback: "Arial",
});

export function PortfolioDocument({ children, lang }: { children: React.ReactNode; lang: Lang }) {
  return (
    <html
      lang={lang}
      dir={lang === "fa" ? "rtl" : "ltr"}
      className={`${vazirmatnVariable.variable} ${spaceGrotesk.variable}`}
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(lang)).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
