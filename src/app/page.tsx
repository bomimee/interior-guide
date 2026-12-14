import { Suspense } from "react"
import HomeContent from "./home-content"

export default function HomePage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-8" />}>
      <HomeContent />
    </Suspense>
  )
}
