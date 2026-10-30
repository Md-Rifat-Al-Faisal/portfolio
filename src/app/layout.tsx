import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Md. Rifat Al Faisal | Full-Stack Web Developer",
  description:
    "Portfolio of Md. Rifat Al Faisal — Full-Stack Web Developer specialized in Next.js, React, Tailwind CSS, and scalable web architectures.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {/* Animated gradient background */}
        <div className="gradient-bg" />
        {/* Noise texture overlay */}
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
