"use client"

import Link from "next/link"
import { Compass, Search, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from "@/components/ui/navigation-menu"
import { concepts, continents } from "@/lib/data"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold text-lg tracking-tight">
          <Compass className="h-6 w-6 text-zinc-900" />
          <span className="hidden sm:inline">SpaceTone</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink
                  href="/"
                  className="group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-zinc-100 focus:outline-none"
                >
                  Explore
                </NavigationMenuLink>
              </NavigationMenuItem>
              {continents.map((continent) => (
                <NavigationMenuItem key={continent}>
                  <NavigationMenuLink
                    href={`/?continent=${continent.toLowerCase()}`}
                    className="group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-zinc-100 focus:outline-none"
                  >
                    {continent}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="md:hidden">
            <Search className="h-5 w-5" />
          </Button>

          <Sheet>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon" className="md:hidden" />
              }
            >
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px]">
              <nav className="flex flex-col gap-4 mt-8">
                <Link href="/" className="text-lg font-medium px-2 py-1 hover:text-zinc-600 transition-colors">
                  Explore All
                </Link>
                {continents.map((continent) => (
                  <Link
                    key={continent}
                    href={`/?continent=${continent.toLowerCase()}`}
                    className="text-lg font-medium px-2 py-1 hover:text-zinc-600 transition-colors"
                  >
                    {continent}
                  </Link>
                ))}
                <hr className="my-2" />
                {concepts.map((concept) => (
                  <Link
                    key={concept.id}
                    href={`/concept/${concept.slug}`}
                    className="text-sm px-2 py-1 hover:text-zinc-600 transition-colors text-zinc-500"
                  >
                    {concept.nameKr}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
