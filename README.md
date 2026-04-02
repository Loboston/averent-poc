# Averent — Creator Discovery POC

A founder-demo-quality proof of concept for Averent's creator discovery product.

## What this is

This is a "Creator Discovery + Profile Preview" experience — the core loop of a creator-brand matching platform. It demonstrates what the product could feel like from a brand's perspective: finding the right creator, understanding their fit, and taking action.

## Product rationale

The key insight driving this design is that **discovery is only valuable if it surfaces the right fit**. Showing follower counts alone commoditizes creators. This POC surfaces:

- **Match score** — a ranked relevance signal (simulated here, would be ML-driven in production) so brands see their best options first
- **Collaboration signals** — past brand deals, niche tags, and platform presence tell a richer story than vanity metrics
- **Availability indicators** — "Open to collab" status and response time reduce the cold-contact friction that kills deals
- **Saved pipeline** — persisted bookmarks mean brands can curate shortlists across sessions, the natural precursor to a campaign workflow

## Features

- Full-text search across name, bio, handle, and tags
- Category filter pills (Lifestyle, Tech, Fashion, Fitness, Food, Travel, Gaming, Beauty, Finance)
- Sort by match score, followers, engagement rate, or average views
- Creator cards with stats, platform badges, niche tags, and collaboration history
- Slide-in profile panel with match score visualization, portfolio grid, and contact CTA
- Bookmark/save creators with localStorage persistence
- Empty states for both search misses and empty saved list
- Responsive layout (1 → 2 → 3 → 4 column grid)

## Technical choices

| Choice | Why |
|---|---|
| React + Vite | Fast dev loop, no config overhead |
| Tailwind CSS v4 | Utility-first, no separate config file needed in v4 |
| lucide-react | Lightweight, consistent icon set |
| localStorage for saves | No backend needed; demonstrates the right UX pattern |
| DiceBear avatars | Deterministic, realistic-looking avatars without real images |
| picsum.photos | Placeholder portfolio images that look real |

No routing, no auth, no state management library — the scope doesn't need them.

## Running locally

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

## Project structure

```
src/
  components/
    Header.jsx           # Sticky nav
    SearchBar.jsx        # Search input + category pills + sort
    CreatorCard.jsx      # Grid card with stats and save button
    ProfileModal.jsx     # Slide-in profile panel
    EmptyState.jsx       # Zero-result states
  data/
    creators.js          # Mock creator data + helpers
  hooks/
    useSavedCreators.js  # localStorage persistence hook
  App.jsx                # Root — state, filtering, layout
  main.jsx
  index.css              # Tailwind v4 import
```
