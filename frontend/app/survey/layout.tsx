import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Formulir Survei",
  robots: {
    index: false,
    follow: false,
  },
}

export default function SurveyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
