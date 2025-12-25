import type { Metadata } from "next";
import { Poppins, Montserrat } from "next/font/google";
import "./globals.css";
import AOSProvider from "@/components/AOSProvider";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
});

const serrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-serrat",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Teste",
  description: "Teste",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${serrat.variable} ${poppins.variable} antialiased`}
      >
        <AOSProvider />
        {children}
      </body>
    </html>
  );
}
