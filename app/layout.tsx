import "./globals.css";

import { Auth0Provider } from "@auth0/nextjs-auth0/client";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { isAuth0Configured } from "@/lib/auth0-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pharmacy",
  description: "Pharmacy management app",
};

const RootLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {isAuth0Configured() ? (
          <Auth0Provider>{children}</Auth0Provider>
        ) : (
          children
        )}
      </body>
    </html>
  );
};

export default RootLayout;
