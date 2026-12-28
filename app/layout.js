import { GoogleTagManager } from "@next/third-parties/google";
import { Inter } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/footer";
import ScrollToTop from "./components/helper/scroll-to-top";
import Navbar from "./components/navbar";
import "./css/globals.scss";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  metadataBase: new URL("https://mohdsohaildev.vercel.app"),
  title: "Mohammed Sohail | MERN Stack Developer",
  description:
    "Portfolio of Mohammed Sohail — MERN Stack Developer building full-stack web applications, responsive interfaces, dashboards and workflow tools.",
  openGraph: {
    type: "website",
    url: "https://mohdsohaildev.vercel.app/",
    title: "Mohammed Sohail | MERN Stack Developer",
    description:
      "Portfolio of Mohammed Sohail — MERN Stack Developer building full-stack web applications, responsive interfaces, dashboards and workflow tools.",
    images: [
      {
        url: "/og-image.png",
        alt: "Mohammed Sohail | MERN Stack Developer portfolio preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammed Sohail | MERN Stack Developer",
    description:
      "Portfolio of Mohammed Sohail — MERN Stack Developer building full-stack web applications, responsive interfaces, dashboards and workflow tools.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }) {
  const tagManagerId = process.env.NEXT_PUBLIC_GTM;

  return (
    <html lang="en">
      <body className={inter.className}>
        <ToastContainer position="bottom-right" theme="light" />
        <main className="portfolio-shell relative min-h-screen px-5 sm:px-8 lg:px-10 text-[#202522]">
          <Navbar />
          {children}
          <ScrollToTop />
        </main>
        <Footer />
      </body>
      {tagManagerId ? <GoogleTagManager gtmId={tagManagerId} /> : null}
    </html>
  );
}
