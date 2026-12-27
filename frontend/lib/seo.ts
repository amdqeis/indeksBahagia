export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://survey-smparrafidrajat.com"
).replace(/\/+$/, "")

export const SITE_NAME = "Indeks Bahagia — Survey Arrafi"
export const SITE_TITLE =
  "Indeks Bahagia — Survey Arrafi (School Happiness Index)"
export const SITE_DESCRIPTION =
  "Platform digital survei dan pemantauan Indeks Kebahagiaan Siswa (School Happiness Index) harian dan mingguan di SMP Ar-Rafi' Drajat."
export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined

export function getJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        inLanguage: "id-ID",
        description: SITE_DESCRIPTION,
      },
      {
        "@type": "WebApplication",
        name: SITE_TITLE,
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/og-image.jpg`,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        inLanguage: "id-ID",
        description: SITE_DESCRIPTION,
      },
    ],
  }
}
