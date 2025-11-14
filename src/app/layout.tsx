import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { Sidenav } from "@/components/sidenav";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mini Tractian",
  description: "Overview for KPI's and health of the company",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} antialiased`}
      >
        <SidebarProvider>
          {!false && <Sidenav />}
          <SidebarTrigger
            className="cursor-pointer z-50 w-10 h-10"
            size="icon-lg"
          />
          <main className="p-6 pl-0 w-full">{children}</main>
        </SidebarProvider>
      </body>
    </html>
  );
}
