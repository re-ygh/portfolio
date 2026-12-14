import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { vazirmatnVariable } from "next-persian-fonts/vazirmatn-variable";

export const metadata: Metadata = {
  title: "Reza Yaghoubi",
  description: "Software Engineer & Full-Stack Developer. Building thoughtful digital products from idea to production.",
  openGraph: { title: "Reza Yaghoubi", description: "Building digital experiences that make an impact.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={vazirmatnVariable.variable} suppressHydrationWarning><body>
    <Script id="reset-scroll-on-reload" strategy="beforeInteractive">
      {`(() => {
        const navigation = performance.getEntriesByType("navigation")[0];
        if (!navigation || navigation.type !== "reload") return;

        const previousRestoration = history.scrollRestoration;
        history.scrollRestoration = "manual";
        let didReset = false;

        const resetToHeader = () => {
          if (didReset) return;
          didReset = true;

          const root = document.documentElement;
          const previousBehavior = root.style.scrollBehavior;
          root.style.scrollBehavior = "auto";
          window.scrollTo(0, 0);
          root.scrollTop = 0;
          if (document.body) document.body.scrollTop = 0;

          requestAnimationFrame(() => {
            root.style.scrollBehavior = previousBehavior;
            history.scrollRestoration = previousRestoration;
          });
        };

        window.addEventListener("pageshow", resetToHeader, { once: true });
        if (document.readyState === "complete") resetToHeader();
      })();`}
    </Script>
    {children}
  </body></html>;
}
