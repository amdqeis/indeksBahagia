import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Data Siswa",
  robots: {
    index: false,
    follow: false,
  },
}

export default function DataSiswaLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
