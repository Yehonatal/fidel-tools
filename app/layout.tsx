import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fidel Tools — Software for Ethiopic language, data, and AI",
  description:
    "Fidel Tools builds open-source libraries, structured datasets, and future models for Amharic and Ethiopic scripts.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var saved = localStorage.getItem("fidel-theme");
                  var theme = saved === "light" ? "light" : "dark";
                  if (theme === "dark") {
                    document.documentElement.classList.add("dark");
                    document.documentElement.style.backgroundColor = "#080809";
                    document.documentElement.style.color = "#f4f4f5";
                  } else {
                    document.documentElement.classList.remove("dark");
                    document.documentElement.style.backgroundColor = "#fafaf9";
                    document.documentElement.style.color = "#111110";
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
