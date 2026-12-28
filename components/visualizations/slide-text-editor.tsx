"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import type { GeneratedDraft } from "@/lib/client/guest-draft"
import type { SlideBlock } from "@/lib/types"

type Field = { label: string; value: string; apply: (text: string) => void }

// Expose only editable text. IDs, layout discriminants and reference URLs stay fixed.
function blockFields(block: SlideBlock): Field[] {
  switch (block.kind) {
    case "paragraph": return [{ label: "Paragraph", value: block.text, apply: (text) => { block.text = text } }]
    case "bullets": return block.items.map((value, index) => ({
      label: `Bullet ${index + 1}`, value, apply: (text) => { block.items[index] = text },
    }))
    case "timeline": return block.items.flatMap((item) => [
      { label: "Label", value: item.label, apply: (text: string) => { item.label = text } },
      { label: "Detail", value: item.detail, apply: (text: string) => { item.detail = text } },
    ])
    case "stats": return block.items.flatMap((item) => [
      { label: "Label", value: item.label, apply: (text: string) => { item.label = text } },
      { label: "Value", value: item.value, apply: (text: string) => { item.value = text } },
      { label: "Detail", value: item.detail, apply: (text: string) => { item.detail = text } },
    ])
    case "quote": return [
      { label: "Quote", value: block.quote, apply: (text) => { block.quote = text } },
      { label: "Byline", value: block.byline, apply: (text) => { block.byline = text } },
    ]
    case "callout": return [
      { label: "Label", value: block.label, apply: (text) => { block.label = text } },
      { label: "Value", value: block.value, apply: (text) => { block.value = text } },
    ]
    case "code": return [{ label: "Code", value: block.code, apply: (text) => { block.code = text } }]
  }
}

export function SlideTextEditor({ id, draft, busy, onApply }: {
  id: string
  draft: GeneratedDraft
  busy: boolean
  onApply: (id: string, previous: GeneratedDraft, next: GeneratedDraft) => void
}) {
  const [error, setError] = useState("")
  const [open, setOpen] = useState(false)
  if (!draft.deckSource || draft.document.kind !== "slides") return null
  if (!open) return <Button variant="outline" type="button" disabled={busy} onClick={() => setOpen(true)}>Edit Slides</Button>

  const source = structuredClone(draft.deckSource)
  const slides = source.slides.map((slide) => [
    { label: "Title", value: slide.title, apply: (text: string) => { slide.title = text } },
    { label: "Summary", value: slide.summary, apply: (text: string) => { slide.summary = text } },
    ...slide.blocks.flatMap(blockFields),
    { label: "Notes", value: slide.notes, apply: (text: string) => { slide.notes = text } },
  ])
  return (
    <form className="grid gap-4" onSubmit={(event) => {
      event.preventDefault()
      if (busy || draft.document.kind !== "slides") return
      const values = new FormData(event.currentTarget)
      slides.forEach((fields, index) => fields.forEach((field, position) => {
        const value = values.get(`${index}-${position}`)
        if (typeof value === "string") field.apply(value)
      }))
      const document = { ...draft.document, slides: { ...draft.document.slides, items: source.slides } }
      const edited = { ...draft, document, deckSource: source }
      delete edited.artifactHtml
      try {
        onApply(id, draft, edited)
        setError("")
        setOpen(false)
      } catch {
        setError("Could not apply these changes to the current draft. Copy your edits before reopening it.")
      }
    }}>
      {slides.map((fields, index) => (
        <fieldset className="grid gap-2" key={index} disabled={busy}>
          <legend className="font-medium">Slide {index + 1}</legend>
          {fields.map((field, position) => (
            <label key={position} className="grid gap-1 text-sm">
              {field.label}
              <Textarea name={`${index}-${position}`} defaultValue={field.value} />
            </label>
          ))}
        </fieldset>
      ))}
      {error ? <p role="alert">{error}</p> : null}
      <div className="flex gap-2">
        <Button type="submit" disabled={busy}>Apply changes</Button>
        <Button type="button" variant="outline" onClick={() => { setOpen(false); setError("") }}>Cancel</Button>
      </div>
    </form>
  )
}
