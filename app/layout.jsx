import "./globals.css";
import { SITE_URL } from "@/lib/config";

const TITLE = "EduCloud — The Complete School Management Portal";
const DESCRIPTION =
  "EduCloud runs your entire school from one cloud portal — students, teachers, houses, extracurriculars, homework, exams and fees — with an AI guidance assistant and role-based access for admins, teachers and students.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s · EduCloud",
  },
  description: DESCRIPTION,
  applicationName: "EduCloud",
  keywords: [
    "school management software",
    "student information system",
    "SIS",
    "school ERP",
    "EduCloud",
    "education portal",
    "homework management",
    "attendance software",
    "school houses",
    "AI assistant for schools",
  ],
  authors: [{ name: "EduCloud" }],
  creator: "EduCloud",
  publisher: "EduCloud",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "EduCloud",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "education",
};

export const viewport = {
  themeColor: "#534ab7",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "EduCloud",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web",
  description: DESCRIPTION,
  url: SITE_URL,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  featureList: [
    "Student directory with class & section filters",
    "Teacher management",
    "School houses and points",
    "Extracurricular activities",
    "Homework calendar",
    "Syllabus, exams and results",
    "Fees, attendance and timetable",
    "AI guidance assistant",
  ],
  publisher: {
    "@type": "Organization",
    name: "EduCloud",
    url: SITE_URL,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-800 antialiased">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
