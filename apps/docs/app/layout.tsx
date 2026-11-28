import type { Metadata } from "next"
import type { ReactNode } from "react"

import Footer from "@/components/footer"
import Header from "@/components/header"

import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "shadcn UI SDK",
    template: "%s | shadcn UI SDK",
  },
  description:
    "Editable React components with shadcn styling and UI SDK interaction behavior.",
}

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  )
}
