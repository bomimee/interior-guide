interface ColorPaletteProps {
  colors: {
    primary: string
    secondary: string
    accent: string
    primaryLabel?: string
    secondaryLabel?: string
    accentLabel?: string
  }
}

export default function ColorPalette({ colors }: ColorPaletteProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Color Palette · 60:30:10 Rule</p>
      <div className="flex h-8 w-full overflow-hidden rounded-full">
        <div
          className="h-full"
          style={{ backgroundColor: colors.primary, width: "60%" }}
          title={colors.primaryLabel || colors.primary}
        />
        <div
          className="h-full"
          style={{ backgroundColor: colors.secondary, width: "30%" }}
          title={colors.secondaryLabel || colors.secondary}
        />
        <div
          className="h-full"
          style={{ backgroundColor: colors.accent, width: "10%" }}
          title={colors.accentLabel || colors.accent}
        />
      </div>
      <div className="flex justify-between text-[10px] text-zinc-400">
        <span>{colors.primaryLabel}</span>
        <span>{colors.secondaryLabel}</span>
        <span>{colors.accentLabel}</span>
      </div>
    </div>
  )
}
