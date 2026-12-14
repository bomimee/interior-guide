"use client"

import { useState, use } from "react"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { ArrowLeft, MapPin } from "lucide-react"
import { getConceptBySlug } from "@/lib/data"
import ColorPalette from "@/components/ColorPalette"
import ProductPinModal from "@/components/ProductPinModal"
import AdSenseSlot from "@/components/AdSenseSlot"
import { Badge } from "@/components/ui/badge"
import type { Product } from "@/lib/data"

export default function ConceptPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const concept = getConceptBySlug(slug)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  if (!concept) {
    notFound()
  }

  const handlePinClick = (product: Product) => {
    setSelectedProduct(product)
    setModalOpen(true)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back */}
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-800 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to explorer
      </Link>

      {/* Hero */}
      <section className="relative mb-10 overflow-hidden rounded-3xl">
        <div className="relative aspect-[21/9] min-h-[300px]">
          <Image
            src={concept.image}
            alt={concept.name}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm">
              {concept.continent}
            </Badge>
            <div className="flex items-center gap-1 text-white/70 text-sm">
              <MapPin className="h-3.5 w-3.5" />
              {concept.country}
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white sm:text-4xl">{concept.name}</h1>
          <p className="text-sm text-white/60 mt-0.5">{concept.nameKr}</p>
        </div>
      </section>

      {/* Description + Palette */}
      <div className="mb-10 grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <h2 className="text-lg font-semibold text-zinc-900 mb-2">About this style</h2>
          <p className="text-zinc-600 leading-relaxed">{concept.longDescription}</p>
        </div>
        <div>
          <ColorPalette colors={concept.colorPalette} />
        </div>
      </div>

      {/* Ad Banner */}
      <AdSenseSlot type="banner" className="mb-10 rounded-xl" />

      {/* Reference Gallery */}
      <section>
        <h2 className="text-xl font-semibold text-zinc-900 mb-6">Reference Gallery</h2>
        <div className="grid gap-8 md:grid-cols-2">
          {concept.references.map((ref, index) => (
            <div key={ref.id} className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white">
              <div className="relative aspect-[4/3]">
                <Image
                  src={ref.url}
                  alt={ref.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading={index === 0 ? "eager" : "lazy"}
                />
                {ref.pins.map((pin) => (
                  <button
                    key={pin.id}
                    onClick={() => handlePinClick(pin.product)}
                    className="absolute z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-lg backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:bg-white hover:shadow-xl"
                    style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                    title={pin.product.name}
                  >
                    <span className="text-xs font-bold text-zinc-800">$</span>
                  </button>
                ))}
              </div>
              <div className="p-4">
                <p className="text-sm text-zinc-600">{ref.alt}</p>
                <p className="text-xs text-zinc-400 mt-1">
                  {ref.pins.length} shoppable product{ref.pins.length > 1 ? "s" : ""}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* In-feed Ad */}
      <AdSenseSlot type="in-feed" className="mt-10 rounded-xl" />

      {/* Product Modal */}
      <ProductPinModal
        product={selectedProduct}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </div>
  )
}
