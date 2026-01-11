"use client"

import { useEffect, useState } from "react"
import Loader from "@/components/Loader"
import "./globals.css"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => setLoading(false), 3000)
  }, [])

  return (
    <html lang="en">
      <body>
        {loading && <Loader />}
        {!loading && children}
      </body>
    </html>
  )
}
