import { Inter } from "next/font/google";
import "./globals.css";
import StoreLayout from "../components/StoreLayout/StoreLayout";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "TechBite | Premium Electronics",
  description: "Shop the latest mobile phones, laptops, and more.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <StoreLayout>{children}</StoreLayout>
      </body>
    </html>
  );
}

