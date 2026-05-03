# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

---

## Bible App (`artifacts/mobile`)

Expo ~54 + expo-router ~6 mobile Bible app. React Native 0.81.5.

### Features

- **Translations**: KJV, WEB, ASV (via bible-api.com); Greek NT (TR), Hebrew (modern), LXX (via getbible.net)
- **Reader**: horizontal swipe between chapters; prefetches adjacent chapters; parallel column view
- **Parallel view**: tap ≣ icon in reader header; left = primary translation, right = configurable (defaults to original language); tap right label to cycle translations
- **Word definitions**: long-press any non-common word → Strong's concordance bottom sheet
- **Cross-references**: tap any verse → actions panel → "References" → `CrossRefModal`
  - 80 key passages indexed in `constants/crossRefs.ts`
  - Fetches live verse text for each referenced passage in current translation
  - Grouped by relationship type: Prophecy fulfilled / Foreshadows / Parallel account / Direct reference / Related theme / OT foreshadowing
  - Tap any reference to navigate directly to that passage
  - Verse numbers highlighted in accent color when cross-refs exist
- **Language modal**: tap verse → Languages → shows original Hebrew/Greek interlinear per word
- **Bookmarks**: persistent via AsyncStorage; shown on Bookmarks tab
- **Dark/light mode**: auto from system
- **Font size**: configurable via Settings
- **Recent history**: last 20 read passages tracked

### Key Files

- `app/reader.tsx` — reader screen with parallel view, chapter cache, all modals wired
- `app/(tabs)/index.tsx` — home page with featured passages
- `components/VerseItem.tsx` — single verse; actions panel (Languages | Bookmark | References)
- `components/CrossRefModal.tsx` — cross-reference bottom sheet with live verse text loading
- `components/WordDefinitionModal.tsx` — Strong's concordance word lookup
- `components/LanguageModal.tsx` — original language interlinear view
- `constants/crossRefs.ts` — 80 curated cross-reference entries across OT and NT
- `constants/bible.ts` — BOOKS array, TRANSLATIONS, Strong's entries, `getBookById`, `isCommonWord`
- `services/bibleApi.ts` — `fetchChapter`, `searchVerses`; routes to bible-api.com or getbible.net
- `context/BibleContext.tsx` — translation, font size, recent history, last read
- `context/BookmarksContext.tsx` — bookmark CRUD, AsyncStorage persistence
- `hooks/useColors.ts` — light/dark palette; `type ColorPalette = ReturnType<typeof useColors>`

### Metro/Babel Rules

- **Never** use inline `ReturnType<typeof import(...)>` in type positions — Metro/Babel rejects dynamic import expressions in type position. Use a named type alias instead.
- **Never** nest a `Pressable` inside another `Pressable` — crashes React's renderer on web. Use the actions panel or modal patterns instead.
- Use `Platform.OS !== "web"` as a constant `USE_NATIVE_DRIVER` for `Animated` values.
- Cache pattern in reader: keyed `"chapter|translation"`, stored in `Record<string, BibleVerse[] | "loading" | "error">`. Use `cacheRef.current` in async callbacks to avoid stale closures.
