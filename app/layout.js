import Footer from "./components/layout/Footer/Footer";
import Header from "./components/layout/Header/Header";
import "./globals.css";
import { Noto_Kufi_Arabic } from "next/font/google";

const notoKufi = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-kufi",
  display: "swap",
});

export const metadata = {
  title: "Ananas",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" data-theme="light">
      <body className={`${notoKufi.className}`}>
        <Header />

        <main className="min-h-screen">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
