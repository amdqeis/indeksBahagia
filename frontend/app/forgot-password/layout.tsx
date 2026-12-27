import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Reset Kata Sandi",
  robots: {
    index: false,
    follow: false,
  },
}

export default function ForgotPasswordLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
