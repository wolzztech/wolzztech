import type { Metadata } from "next";
import localFont from "next/font/local";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo/json-ld";
import { rootMetadata } from "@/lib/seo/metadata";
import "./globals.css";

const montserrat = localFont({
  variable: "--font-montserrat",
  src: [
    { path: "../public/fonts/Montserrat-Thin.ttf", weight: "100", style: "normal" },
    { path: "../public/fonts/Montserrat-ExtraLight.ttf", weight: "200", style: "normal" },
    { path: "../public/fonts/Montserrat-Light.ttf", weight: "300", style: "normal" },
    { path: "../public/fonts/Montserrat-Regular.ttf", weight: "400", style: "normal" },
    { path: "../public/fonts/Montserrat-Medium.ttf", weight: "500", style: "normal" },
    { path: "../public/fonts/Montserrat-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../public/fonts/Montserrat-Bold.ttf", weight: "700", style: "normal" },
    { path: "../public/fonts/Montserrat-ExtraBold.ttf", weight: "800", style: "normal" },
    { path: "../public/fonts/Montserrat-Black.ttf", weight: "900", style: "normal" },
  ],
});

export const metadata: Metadata = rootMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        {children}
      </body>
    </html>
  );
}
