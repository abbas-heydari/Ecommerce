import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ecommerce.local"),
  title: {
    default: "Ecommerce | Fast Product Discovery",
    template: "%s | Ecommerce",
  },
  description:
    "Browse fast-moving electronics, beauty, grocery, and home products in a production-quality Next.js catalog.",
  applicationName: "Ecommerce",
  keywords: [
    "Ecommerce",
    "quick commerce",
    "product catalog",
    "Next.js ecommerce",
  ],
  openGraph: {
    title: "Ecommerce",
    description:
      "A fast e-commerce product catalog inspired by quick-commerce marketplaces.",
    url: "/",
    siteName: "Ecommerce",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#F8F9FA] font-sans text-[#111827]">
        <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-[#FFFFFF]">
          <nav
            className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
            aria-label="Main navigation"
          >
            <Link href="/" className="text-xl font-bold text-[#111827]">
              Ecommerce
            </Link>
            <div className="flex items-center gap-4 text-sm font-medium text-[#374151]">
              <Link className="hover:text-[#111827]" href="/">
                Home
              </Link>
              <Link className="hover:text-[#111827]" href="/products">
                Products
              </Link>
            </div>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}

/*
BREAKDOWN

- RootLayout is a Server Component because root metadata and shared shell markup
  are resolved on the server and do not need browser hooks.
- The metadata export uses Next's Metadata API instead of manual head tags, which
  lets Next deduplicate and stream head content correctly.
- The sticky header is static navigation, so it stays in the layout while page
  content changes beneath it.
*/
