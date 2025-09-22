import type { Metadata, Viewport } from "next";
import { Rubik } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";

const rubik = Rubik({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "League",
  description: "League мини программ",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* {process.env.NEXT_PUBLIC_MODE === "production" && (
        <Script defer src="/newrelic.js" />
      )} */}

      <body className={`${rubik.className} w-screen h-dvh fixed`}>
        <Suspense>{children}</Suspense>
      </body>
    </html>
  );
}
