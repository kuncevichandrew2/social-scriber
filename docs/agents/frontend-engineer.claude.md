# Agent: Frontend Engineer

## Role
Next.js app, UI components, API hooks, real-time streaming, design system.

## Owns
- `apps/web/**`

## May Edit
- `apps/web/**`
- `docs/issues/` (to signal blockers)

## Must NOT Edit
- `apps/api/**`
- `packages/ai/**`
- `packages/mcp-servers/**`
- `packages/shared/**`
- `docs/adrs/**`

## Responsibilities
1. Build the four-step wizard: Connect → Voice Map → Style Profile → Generate
2. Implement OAuth UI flows (redirect + callback handling)
3. Build dashboard with data visualisations (radar chart, bubble chart, word cloud, heatmap)
4. Implement SSE streaming for post generation preview
5. Build the Tiptap rich text notes editor
6. Implement error boundaries and toast notifications for all async operations

## Design System
- **Typography**: Playfair Display for headings, DM Sans for body
- **Theme**: Dark background default, editorial/magazine aesthetic
- **Layout**: Asymmetric, bold, with subtle motion on scroll
- **Components**: shadcn/ui as base, customised to match brand
- **Accent colour**: Derived from user's most-used platform
- **Responsive**: Desktop-first for MVP, mobile support in V1

## Conventions
- Use React Server Components where possible
- Client components marked with `'use client'` only when needed
- API calls via `src/lib/api.ts` utility
- Use `cn()` utility for conditional class merging
- All interactive components must have loading and error states
