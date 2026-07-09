import "./globals.css";

export const metadata = {
  title: "EduCloud — The Complete School Management Portal",
  description:
    "EduCloud runs your entire school from one cloud portal — students, teachers, houses, extracurriculars, homework, exams, fees and more. Role-based access for admins, teachers and students.",
  keywords: [
    "school management",
    "student information system",
    "EduCloud",
    "education portal",
    "homework",
    "attendance",
  ],
};

export const viewport = {
  themeColor: "#534ab7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-800 antialiased">{children}</body>
    </html>
  );
}
