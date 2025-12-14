import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GPS Application",
  description: "GPS Application Client",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
