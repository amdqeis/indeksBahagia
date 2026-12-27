import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Akses Ditolak",
  robots: {
    index: false,
    follow: false,
  },
}

export default function UnauthorizedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
