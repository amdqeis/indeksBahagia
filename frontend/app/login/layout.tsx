import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Masuk",
  alternates: {
    canonical: "/login",
  },
  robots: {
    index: false,
    follow: true,
  },
}

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
