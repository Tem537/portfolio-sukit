import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Toaster } from "@/components/ui/sonner"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: {
    default: "Sukit Portfolio | Junior Programmer",
    template: "%s | Sukit Portfolio",
  },
  description:
    "พอร์ตโฟลิโอของ สุกิจ โคตรฮุย (หลิว) Junior Programmer | Software Developer รวมโปรไฟล์ ทักษะ ผลงาน ประสบการณ์ การศึกษา ใบเซอร์ และช่องทางติดต่อ.",
  keywords: [
    "Sukit",
    "สุกิจ โคตรฮุย",
    "Junior Programmer",
    "Portfolio",
    "Next.js",
    "TypeScript",
    "เว็บแอปพลิเคชัน",
  ],
  authors: [{ name: "Sukit Kodhui" }],
  openGraph: {
    type: "website",
    locale: "th_TH",
    siteName: "Sukit Portfolio",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  )
}
