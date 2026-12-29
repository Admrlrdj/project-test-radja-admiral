import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import Header from "@/components/Header";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Suitmedia | Ideas",
  description: "Articles and insights from Suitmedia Ideas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="flex min-h-screen flex-col bg-white text-neutral-900 antialiased">
        <Header />
        {children}
        <footer className="border-t border-neutral-200 bg-[#F7F5F2]">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 py-6 text-sm text-neutral-600 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <p className="font-medium text-neutral-800">
              suitmedia frontend test
            </p>
            <Link
              href="/ideas"
              className="inline-flex min-h-[44px] items-center font-medium text-[#C94A00] underline-offset-4 hover:underline"
            >
              Back to Ideas
            </Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
