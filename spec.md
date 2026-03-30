# Unique Facts

## Current State
New project with empty Motoko backend and no frontend pages.

## Requested Changes (Diff)

### Add
- A facts website with curated unique facts across categories: Science, History, Nature, Space
- Hero section with headline and "Discover Random Fact" CTA
- "Fact of the Day" featured banner
- Category filter chips (All, Science, History, Nature, Space)
- Card grid displaying facts with title, excerpt, category badge, and image
- Navigation with category links
- Footer with links and social icons

### Modify
- Backend to store and serve facts with category, title, body, and image fields

### Remove
- Nothing

## Implementation Plan
1. Backend: store facts (id, title, body, category, imageUrl), seed sample data, expose query functions (getAllFacts, getFactsByCategory, getFactOfTheDay, getRandomFact)
2. Frontend: build full page layout matching design -- header/nav, hero, fact-of-the-day banner, category filter, 3-column card grid, footer
3. Wire frontend to backend APIs
