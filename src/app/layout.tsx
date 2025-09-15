import type { Metadata } from "next";
import { Suspense } from "react";
import { Inter } from "next/font/google";

import "./globals.css";
import { Providers } from "@/app/providers";
import Header from "@/components/Header";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "NHub | Social Network",
  description:
    "NHub is a modern social network to share posts, connect with friends, and chat online.",
  openGraph: {
    title: "NHub",
    description:
      "Join NHub to connect with friends, share stories, and explore vibrant communities.",
    url: "https://nhub.com",
    siteName: "NHub",
    images: [
      {
        url: "https://funix.edu.vn/wp-content/uploads/2021/08/funix-blog-cong-nghe-1.jpg",
        width: 1200,
        height: 630,
        alt: "NHub Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NHub",
    description:
      "NHub – a social network to share, chat and build communities.",
    images: [
      "https://funix.edu.vn/wp-content/uploads/2021/08/funix-blog-cong-nghe-1.jpg",
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <Providers>
          <Suspense fallback={<div />}>
            <Header />
            {children}
          </Suspense>
        </Providers>
      </body>
    </html>
  );
}
