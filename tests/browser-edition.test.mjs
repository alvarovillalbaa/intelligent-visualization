import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync, readdirSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { resolve, relative, dirname } from "node:path"

const root = fileURLToPath(new URL("../", import.meta.url))
const read = path => readFileSync(resolve(root, path), "utf8")
const routes = readdirSync(resolve(root, "app"), { recursive: true })
  .map(path => path.replaceAll("\\", "/"))
  .filter(path => /(^|\/)(page|layout|route|opengraph-image)\.tsx?$/.test(path))
  .sort()

test("only the browser editor and request-scoped utilities are routed", () => {
  assert.deepEqual(routes, [
    "api/brand/extract/route.ts", "api/file-context/route.ts", "api/generate/route.ts",
    "api/system/capabilities/route.ts", "api/visualizations/artifact/route.ts",
    "api/visualizations/generate/route.ts", "layout.tsx", "page.tsx",
  ])
})

test("runtime imports do not lead back to sign-in or a persistent server store", () => {
  const seen = new Set()
  function visit(path) {
    if (seen.has(path)) return
    seen.add(path)
    const source = read(path)
    for (const [, specifier] of source.matchAll(/(?:from\s+|import\s*\(\s*)["']([^"']+)["']/g)) {
      assert.doesNotMatch(specifier, /^(?:node:sqlite|@supabase\/|convex\/)/)
      if (!specifier.startsWith("@/") && !specifier.startsWith(".")) continue
      const base = specifier.startsWith("@/") ? specifier.slice(2) : relative(root, resolve(root, dirname(path), specifier))
      assert.doesNotMatch(base, /^(?:app\/actions|lib\/(?:auth|server-auth|demo-store|repository|persistence|storage)|packages\/provider-|convex\/)/)
      const matched = [".ts", ".tsx", "/index.ts", "/index.tsx"].find(ext => {
        try { read(base + ext); return true } catch { return false }
      })
      if (matched) visit(base + matched)
    }
  }
  for (const route of routes) visit("app/" + route)
  assert.ok(seen.has("lib/client/guest-draft.ts"))
})
