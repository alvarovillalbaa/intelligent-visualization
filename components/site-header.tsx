import Link from "next/link"

export function SiteHeader() {
  return (
    <header className="flex items-center justify-between gap-4 px-5 py-5 sm:px-8">
      <Link href="/" className="text-sm font-semibold tracking-tight text-[#171a17]">
        Intelligent Visualization
      </Link>
      <span className="text-sm text-muted-foreground">Browser storage</span>
    </header>
  )
}
