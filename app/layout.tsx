import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Banner, Navbar, Footer, Divider } from "@/components";
import { ClerkProvider } from "@clerk/nextjs";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Accelerate Hacker News Clone",
  description: "A minimal hackernews clone using Prisma Accelerate",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <div className="bg-white dark:bg-black max-w-[85rem] px-4 sm:px-6 lg:px-8 mx-auto">
            <div className="flex flex-col justify-center items-center mx-auto">
              <Banner />
              <Navbar />
              {children}
              <Divider />
              <Footer />
            </div>
          </div>
        </body>
      </html>
    </ClerkProvider>
  );
}
