import type { Metadata } from "next";
import Script from "next/script";
import Preloader from "@/components/Preloader";
import StyledComponentsRegistry from "@/lib/registry";
import "./globals.css";

export const metadata: Metadata = {
  title: "VELOCE — Hand-built Bicycles",
  description:
    "Veloce Cycle Works — six small-batch, hand-built bicycles. Road, gravel, e-mobility and urban builds, fitted to you.",
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230e4f52' stroke-width='1.8'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3Cpath d='M12 3v18M3.5 8.5l17 7M3.5 15.5l17-7'/%3E%3C/svg%3E",
  },
};

const THEME_SCRIPT = `(function () {
  var isInIframe = window.self !== window.top;
  function applyThemeToDOM(theme) {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
    document.documentElement.setAttribute("data-theme", theme);
  }
  if (isInIframe) {
    window.addEventListener("message", function (event) {
      if (event.data && typeof event.data.theme === "string") {
        var theme = event.data.theme;
        if (theme === "light" || theme === "dark") {
          applyThemeToDOM(theme);
        }
      }
    });
  } else {
    applyThemeToDOM("light");
  }
})();`;

const ERROR_REPORT_SCRIPT = `(function () {
  if (window.self === window.top) return;
  var reported = {};
  window.addEventListener("error", function (event) {
    if (!event || !event.message) return;
    var key = event.message + "|" + (event.filename || "") + "|" + (event.lineno || 0);
    if (reported[key]) return;
    reported[key] = true;
    try {
      window.parent.postMessage(
        {
          type: "sandbox-runtime-error",
          payload: {
            message: String(event.message).slice(0, 500),
            filename: event.filename || "",
            lineno: event.lineno || 0,
            colno: event.colno || 0,
            stack:
              event.error && event.error.stack
                ? String(event.error.stack).slice(0, 2000)
                : ""
          }
        },
        "*"
      );
    } catch (e) {}
  });
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" className="light">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Unbounded:wght@400;500;600;700;800&family=Instrument+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }}
        />
        <Script
          id="err-report"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: ERROR_REPORT_SCRIPT }}
        />
        <StyledComponentsRegistry>
          <Preloader />
          {children}
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}