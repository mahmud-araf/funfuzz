import type { Metadata } from "next";
import "./globals.css";
import { AR_ContextProvider } from "@/contexts/AR_Context";
import { open_sans } from "@/lib/font";
import { Div_ContextProvider } from "@/contexts/Div_Context";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { SignIn_ContextProvider } from "@/contexts/SignIn_Context";
import { ThemeProvider } from '@/contexts/Theme_Context'
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: "FunFuzz",
  description: "A Web app for kids",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${open_sans.className} antialiased`}>
        <ThemeProvider>
          <AR_ContextProvider>
            <Div_ContextProvider>
              <SignIn_ContextProvider>
                <Suspense fallback={<div>Loading...</div>}>
                  <NavBar />
                  <div className="max-w-full min-h-screen">
                    {children}
                  </div>
                  <Footer />
                </Suspense>
              </SignIn_ContextProvider>
            </Div_ContextProvider>
          </AR_ContextProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}