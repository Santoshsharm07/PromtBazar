import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { homepageSeo } from "@/lib/seo/constants";
import { siteUrl } from "@/lib/seo/metadata";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: homepageSeo.title,
    template: "%s",
  },
  description: homepageSeo.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="font-sans antialiased bg-background text-foreground min-h-screen flex flex-col"
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
