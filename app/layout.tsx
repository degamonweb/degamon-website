import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Degamon",
  description: "Degamon",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`antialiased bg-white`} cz-shortcut-listen="true">
        {children}
      </body>
    </html>
  );
}
