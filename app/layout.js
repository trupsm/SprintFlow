import "./globals.css"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import Header from "@/components/header"
import {ClerkProvider} from '@clerk/nextjs'
const inter = Inter({ subsets: ["latin"] })


export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light">
          <Header />

          <main className="min-h-screen">
            {children}
          </main>

         <footer className="bg-[#2c2c2e] text-xl py-10">
          <div className="container mx-auto px-4 text-center text-white">
              <p>Copy Rights Reserved</p>
          </div>
          </footer>

        </ThemeProvider>
      </body>
    </html>
    </ClerkProvider>
  )
}
