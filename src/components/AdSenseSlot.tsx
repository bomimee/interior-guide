interface AdSenseSlotProps {
  type: "banner" | "in-feed" | "sticky"
  className?: string
}

export default function AdSenseSlot({ type, className = "" }: AdSenseSlotProps) {
  if (process.env.NODE_ENV === "development") {
    const labels: Record<string, string> = {
      banner: "Banner Ad (728x90)",
      "in-feed": "In-feed Ad",
      sticky: "Sticky Bottom Banner",
    }
    return (
      <div
        className={`flex items-center justify-center bg-zinc-100 border border-dashed border-zinc-300 text-zinc-400 text-sm ${className}`}
        style={type === "sticky" ? { height: 60 } : type === "banner" ? { height: 90 } : { minHeight: 120 }}
      >
        <span className="text-xs font-medium tracking-wider uppercase">{labels[type]}</span>
      </div>
    )
  }

  return (
    <div className={className}>
      <div
        id={`adsense-${type}`}
        style={type === "sticky" ? { height: 60 } : type === "banner" ? { height: 90 } : { minHeight: 120 }}
      />
    </div>
  )
}
