import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "RAZA MEDIC - Medical Equipment Repair Services Dubai",
  description:
    "Professional medical and laboratory equipment repair and maintenance services in Dubai. Licensed by Department of Economy and Tourism.",
    generator: 'v0.app'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-slate-900 text-white antialiased`}>{children}</body>
    </html>
  )
}
