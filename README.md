# Monova Project — React Native Assignment

**Live Demo (Expo Snack):** https://snack.expo.dev/@murugan_ramakrishnan/monova-project?platform=web

## What’s included
- **Collections**: 2×2 card tiles, chip row, sparkle FAB
- **Outfits**: vertically scrolling section cards (FlashList)
- **Items**: grid + filter chips + active filter pills + skeletons + empty state (FlashList)

## How to run
- Open the Snack link above (runs on **Web**).
- Add dependency: `@shopify/flash-list` in Snack dependencies (used for buttery scrolling).
- (Optional local setup) Use Expo: `npm i && npm run web` if you clone and add an Expo scaffold, and `npm i @shopify/flash-list`.
 
## Data source
- Primary: category-aware images
  - `src/services/images.ts` — unified provider; prefers Unsplash (if `EXPO_PUBLIC_UNSPLASH_KEY` set), falls back to LoremFlickr keyword endpoints, then to curated Picsum IDs.
  - `src/hooks/useCategoryImages.ts` — hook for bags/shoes/accessories/clothing.
- Generic fallback:
  - `src/services/picsum.ts` and `src/hooks/usePicsum*.ts`

Env (optional)
- Create `.env` or set in your shell: `EXPO_PUBLIC_UNSPLASH_KEY=YOUR_KEY`

## Structure (mirrors Snack)
