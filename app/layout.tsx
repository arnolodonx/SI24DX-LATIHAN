
import type { Metadata } from "next";
import "./globals.css";
import Image from "next/image";

export const metadata: Metadata = {
  title: "CRUD Barang",
  description: "Aplikasi CRUD Barang",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" data-theme="retro">
      <body>
        {/* Header */}
        <header>
          <Image
            src="/logo.png"
            alt="Logo"
            width={320}
            height={60}
            priority
          />
        </header>

        {/* Content */}
        <main>{children}</main>

        {/* Footer */}
        <footer>
          &copy; 2026 - Arnol Muhammad Aditya (SI 24 Dx)
        </footer>
      </body>
    </html>
  );
}
