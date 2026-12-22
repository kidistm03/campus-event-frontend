
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Campus Events",
  description: "Discover events happening on campus",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>

        <footer className="footer">
          © 2026 Campus Events. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
