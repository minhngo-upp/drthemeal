import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "The Meal Doctor",
  description: "Dinh dưỡng Lâm sàng",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${inter.className} min-h-screen bg-background`}>
        <div className="flex flex-col h-screen overflow-hidden">
          <Navigation>
            {children}
          </Navigation>
        </div>
      </body>
    </html>
  );
}
