"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string }
  unstable_retry: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="container mx-auto px-4 py-20 text-center">
      <h2 className="text-2xl font-bold text-zinc-900">Something went wrong!</h2>
      <p className="mt-2 text-zinc-500">An unexpected error occurred. Please try again.</p>
      <Button
        onClick={() => unstable_retry()}
        className="mt-6"
        variant="outline"
      >
        Try again
      </Button>
    </div>
  )
}
