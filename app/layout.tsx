import type { Metadata } from "next";
import "./globals.css";
import { AR_ContextProvider } from "@/contexts/AR_Context";
import { open_sans } from "@/lib/font";
import { Div_ContextProvider } from "@/contexts/Div_Context";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";


export const metadata: Metadata = {
  title: "FunFizz",
  description: "A Web app for kids",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${open_sans.className} antialiased`}
      >
      <AR_ContextProvider>
      <Div_ContextProvider>
        <NavBar signin={true}/>
        {children}
        <Footer/>
      </Div_ContextProvider>
      </AR_ContextProvider>
      </body>
    </html>
  );
}
