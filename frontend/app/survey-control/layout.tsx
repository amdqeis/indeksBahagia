import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Kontrol Survei",
  robots: {
    index: false,
    follow: false,
  },
}

export default function SurveyControlLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
