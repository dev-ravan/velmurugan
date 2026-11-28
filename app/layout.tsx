import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Velmurugan R | Frontend Developer – React.js, Next.js, Flutter",
  description: "Portfolio of Velmurugan R, a software developer with 4+ years of experience building web, mobile, desktop and IoT applications, focused on React.js, Next.js and healthcare technology.",
  keywords: ["Velmurugan R", "Frontend Developer", "React.js", "Next.js", "Flutter", "Healthcare Technology"],
  openGraph: { title: "Velmurugan R – Frontend Developer", description: "React.js, Next.js and Flutter developer building healthcare technology.", type: "website" },
};

// Applies saved theme before paint (default: dark) to avoid a flash.
const themeScript = `try{var t=localStorage.getItem('theme');document.documentElement.classList.toggle('dark',t!=='light')}catch(e){document.documentElement.classList.add('dark')}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${body.variable} ${display.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
