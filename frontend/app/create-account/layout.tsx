import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Buat Akun",
  robots: {
    index: false,
    follow: false,
  },
}

export default function CreateAccountLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
