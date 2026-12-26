import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";

export const metadata = { title: "CaterPro", description: "Catering service management platform" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Toaster position="top-center" />
        <Footer />
        <ChatBot />
      </body>
    </html>
  );
}


