import { Archivo } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollTop from "@/components/ScrollTop";
import "./globals.css";

const font = Archivo({ subsets: ["latin"] });

export const metadata = {
  title: "MTC | Moving Beyond Expectations",
  description: "3PL transportation management and freight brokerage.",
  icons: {
    // icon: "/mtc-favicon.png",
    // shortcut: "/mtc-favicon.png",
    // apple: "/mtc-favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={font.className}>
        <ScrollTop />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
