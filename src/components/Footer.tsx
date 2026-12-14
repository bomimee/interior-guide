import { Compass } from "lucide-react"

export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-200 bg-white mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <Compass className="h-4 w-4" />
            <span>SpaceTone — Global Interior Inspiration</span>
          </div>
          <p className="text-xs text-zinc-400">
            &copy; {new Date().getFullYear()} SpaceTone. Product links are affiliate-based.
          </p>
        </div>
      </div>
    </footer>
  )
}
