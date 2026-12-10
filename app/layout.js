import "./globals.css";
import Script from "next/script";

export const metadata = {
  title: "Myanmar Font Converter",
  description: "Convert Myanmar text between Unicode, Zawgyi-One, WinInnwa, and Wwin_Burmese1.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icon-192.png",
    apple: "/icon-192.png",
  },
};

export const viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="https://mmwebfonts.comquas.com/fonts/?font=notosan" />
        <link rel="stylesheet" href="https://mmwebfonts.comquas.com/fonts/?font=zawgyi" />
      </head>
      <body>
        {children}
        <Script src="/tlsMyanmarConverter.js" strategy="beforeInteractive" />
        <Script src="/tlsMyanmarConverterData.js" strategy="beforeInteractive" />
        <Script src="/converter.js" strategy="beforeInteractive" />
      </body>
    </html>
  );
}
