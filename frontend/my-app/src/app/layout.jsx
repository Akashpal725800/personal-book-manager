import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/context/AuthContext";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata = {
  title: "Personal Book Manager",
  description: "Personal Book Manager Application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <Toaster
            position="top-right"
            reverseOrder={false}
          />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}