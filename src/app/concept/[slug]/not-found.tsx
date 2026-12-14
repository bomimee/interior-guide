import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function ConceptNotFound() {
  return (
    <div className="container mx-auto px-4 py-20 text-center">
      <h2 className="text-2xl font-bold text-zinc-900">Concept not found</h2>
      <p className="mt-2 text-zinc-500">The interior concept you&apos;re looking for doesn&apos;t exist.</p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to explorer
      </Link>
    </div>
  )
}
