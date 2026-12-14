"use client"

import { X } from "lucide-react"
import { useState } from "react"
import AdSenseSlot from "@/components/AdSenseSlot"

export default function AdStickyBar() {
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-zinc-200 bg-white shadow-lg">
      <button
        onClick={() => setVisible(false)}
        className="absolute -top-3 right-3 flex h-6 w-6 items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm"
        aria-label="Close ad"
      >
        <X className="h-3 w-3 text-zinc-400" />
      </button>
      <AdSenseSlot type="sticky" />
    </div>
  )
}
