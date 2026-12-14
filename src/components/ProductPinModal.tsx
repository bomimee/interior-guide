"use client"

import Image from "next/image"
import { ExternalLink, ShoppingBag } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Product } from "@/lib/data"
import { openAffiliateLink } from "@/lib/tracking"
import { STORE_COLORS, STORE_NAMES_KR } from "@/lib/affiliate"

interface ProductPinModalProps {
  product: Product | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function ProductPinModal({ product, open, onOpenChange }: ProductPinModalProps) {
  if (!product) return null

  const links = product.affiliateLinks || { [product.store]: product.affiliateUrl }
  const linkEntries = Object.entries(links)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-lg">
            <ShoppingBag className="h-5 w-5" />
            이 공간에 사용된 아이템
          </DialogTitle>
        </DialogHeader>

        <div className="flex gap-4">
          <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl border">
            <Image src={product.image} alt={product.name} fill className="object-cover" sizes="112px" />
          </div>
          <div className="flex flex-col justify-between gap-1">
            <div>
              <h4 className="font-semibold text-zinc-900">{product.nameKr}</h4>
              <p className="text-sm text-zinc-500">{product.name}</p>
              <p className="text-lg font-bold text-zinc-800 mt-0.5">{product.price}</p>
            </div>
            <Badge variant="secondary" className={`w-fit ${STORE_COLORS[product.store] || ""}`}>
              {STORE_NAMES_KR[product.store] || product.store}
            </Badge>
          </div>
        </div>

        <div className="mt-2 space-y-1.5">
          <p className="text-xs font-medium text-zinc-500">구매처</p>
          <div className="grid grid-cols-2 gap-1.5">
            {linkEntries.map(([store, url]) => (
              <Button
                key={store}
                variant="outline"
                size="sm"
                className="gap-1.5 text-xs h-9"
                onClick={() => openAffiliateLink(product.name, store, url)}
              >
                <ExternalLink className="h-3 w-3 shrink-0" />
                <span className={store === product.store ? "font-semibold" : ""}>
                  {STORE_NAMES_KR[store] || store}
                </span>
              </Button>
            ))}
          </div>
          <p className="text-[11px] text-zinc-400 text-center pt-1">
            이 링크를 통해 구매 시 수수료가 지급될 수 있습니다.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
