# Browser edition

Decision of 21 December 2026. This supersedes older plans to require a local database or implement hosted accounts and additional persistence providers for the web editor. Existing provider tools remain separate for migration and compatibility.

## Source changes

- [Home](../app/page.tsx) opens the composer directly. Session lookup, workspace redirection, account controls, authenticated workspace pages and hosted publishing routes are removed from the request path. The capabilities endpoint reports browser storage. The former provider-backed release is available at [the parent revision](https://github.com/alvarovillalbaa/intelligent-visualization/tree/f4e7b8d384512eb6e3d31870fd6d7d45269ed3fc).
- [Draft storage](../lib/client/guest-draft.ts) retains the existing `iv:guest-draft:v2` key, validates a saved batch before restoring it, and strips compiled HTML. Previous temporary drafts retain their deadline when read. Fresh saves use a null deadline. Files, sources and draft text remain accessible to people using the same browser profile. A quota error preserves the existing copy and surfaces the in-memory state.
- The [composer](../components/visualizations/composer.tsx) edits Course, Report and Slides in the same batch. Applying slide text updates both source and document, preserves other drafts and invalidates the previous compiled HTML. HTML preview and download use the isolated preview runtime. Preview votes and lead forms cannot submit anything.
- File extraction, URL lookup, generation and artifact compilation remain stateless server requests. No account or database is required for these routes. AI results still require a configured model provider.

## Release and recovery

Do not remove existing provider data or credentials as part of this source change. Before retiring a live workspace, export its data with the legacy tools, verify a restore in a separate location, and provide existing users access to their own exports. Never import accounts into a shared browser automatically. Roll back to the previous revision if a transition is incomplete. Dated acceptance records apply only to their identified revisions.

1. Run `node --test tests/browser-edition.test.mjs`, lint, typecheck and the focused draft tests. The permanent workflow still tests the separate provider tools.
2. In a clean desktop and narrow browser, open the editor with no database or auth configuration. Check that the home request makes no session lookup. Use authored model responses for all three formats. Apply one edit in each, reload after advancing the clock by a day, and verify sibling drafts and each download in a fresh browser.
3. Exercise an expired legacy draft, quota exhaustion, blocked storage, a failed artifact request followed by retry, and Start over. Check for clear feedback and no loss of the previous durable copy on failed replacement.
4. Confirm the application cannot reach the former sign-in, team, hosted upload, publish, public deck, review, lead and event routes, including direct requests. Inspect the network and filesystem with a clean application run. Keep browser acceptance and real provider execution separate.
