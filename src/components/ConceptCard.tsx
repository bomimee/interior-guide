import Link from "next/link"
import Image from "next/image"
import { MapPin } from "lucide-react"
import type { Concept } from "@/lib/data"
import ColorPalette from "@/components/ColorPalette"
import { Badge } from "@/components/ui/badge"

interface ConceptCardProps {
  concept: Concept
}

export default function ConceptCard({ concept }: ConceptCardProps) {
  return (
    <Link
      href={`/concept/${concept.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={concept.image}
          alt={concept.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-white/80" />
          <span className="text-xs font-medium text-white/90">{concept.country}</span>
        </div>
        <Badge
          className="absolute top-3 right-3 bg-white/90 text-zinc-800 backdrop-blur-sm border-0"
          variant="outline"
        >
          {concept.continent}
        </Badge>
      </div>
      <div className="flex flex-col gap-2 p-4">
        <div className="flex items-baseline justify-between">
          <h3 className="font-semibold text-base text-zinc-900">{concept.name}</h3>
          <span className="text-xs text-zinc-400">{concept.nameKr}</span>
        </div>
        <p className="text-sm text-zinc-500 line-clamp-2 leading-relaxed">{concept.description}</p>
        <ColorPalette colors={concept.colorPalette} />
      </div>
    </Link>
  )
}
