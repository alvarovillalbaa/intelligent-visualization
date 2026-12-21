import { SiteHeader } from "@/components/site-header"
import { Composer } from "@/components/visualizations/composer"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f5ef] text-[#171a17]">
      <SiteHeader />
      <div className="mx-auto w-full max-w-3xl px-5 pb-24 pt-10 sm:px-8 sm:pt-16">
        <Composer introduction={
          <header className="mb-6 max-w-2xl">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Start with your source material.
            </h1>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Paste text, drop files, or point at a page. Then choose what to make of it.
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Drafts stay in this browser. File processing, URL lookup and generation can send your input to the server and configured providers.
            </p>
          </header>
        } />
      </div>
    </main>
  )
}
