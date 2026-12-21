export function GET() {
  return Response.json({
    persistenceProvider: "browser",
    storageProvider: "localStorage",
    authProvider: null,
    realtimeProvider: null,
    aiEnabled: process.env.AI_ENABLED === "true",
    health: { ok: true, checkedAt: new Date().toISOString() },
  }, { headers: { "Cache-Control": "no-store" } })
}
