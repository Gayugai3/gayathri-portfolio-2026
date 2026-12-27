import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

export const metadata: Metadata = {
  title: "Gayathri Gnanaprakash | Frontend & Full-Stack Software Engineer",
  description: "Frontend-focused software engineer with 4+ years building production web apps with React, Next.js and TypeScript. Willing to work abroad, mainly in the UAE.",
};

// Applies saved theme before first paint so there is no light/dark flash.
const noFlash = `try{if(localStorage.getItem('dark')==='1')document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={figtree.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlash }} />
      </head>
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
