# ContentRadar — Full Implementation Prompt

You are building the UI for **ContentRadar**, a social media monitoring tool that tracks Instagram, TikTok, and Twitter accounts. This prompt provides everything you need to implement the complete frontend.

## Before You Start

Please ask me:
1. What React framework should I use? (Next.js, Vite, Remix, etc.)
2. What state management approach? (React state, Zustand, Redux, etc.)
3. What routing library? (React Router, Next.js App Router, etc.)
4. Should I set up a mock API layer, or wire to real endpoints?
5. Any authentication provider preference? (NextAuth, Clerk, custom, etc.)

## What You're Building

ContentRadar has 7 sections plus an application shell:

1. **Shell** — Sidebar navigation with collapsible modes
2. **Authentication** — Login, signup, forgot password (split-screen, no shell)
3. **Dashboard** — Stats, scroll rows, activity feed
4. **Tracked Accounts** — Card/table views, add/pause/remove accounts
5. **Content** — Unified feed with 6 filter types, detail page, select mode
6. **Watchlist** — Save content into color-coded groups
7. **Profile** — User info, tracked accounts summary, activity
8. **Settings** — Appearance (theme) and account (password, delete)

## Context Files

I'm providing:
- `product-overview.md` — Full product context
- `instructions/one-shot-instructions.md` — Step-by-step implementation guide for all milestones
- `design-system/` — Color tokens, font setup, Tailwind configuration
- `data-shapes/overview.ts` — All TypeScript interfaces
- `shell/components/` — Shell component reference implementations
- `sections/[id]/components/` — Section component reference implementations
- `sections/[id]/types.ts` — TypeScript interfaces per section
- `sections/[id]/sample-data.json` — Sample data per section

## Design System

- **Colors:** Indigo primary, Amber secondary, Slate neutral
- **Fonts:** Manrope (headings), Inter (body), JetBrains Mono (mono)
- **CSS:** Tailwind CSS v4 (no tailwind.config.js)
- **Icons:** Lucide React
- **Modes:** Light + Dark mode throughout
- **Responsive:** Mobile-first with sm/md/lg/xl breakpoints

## Implementation Rules

1. All components are props-based — never import data directly
2. Section components do NOT include navigation chrome — the shell handles that
3. Use Tailwind's `dark:` variants for all colors
4. Use responsive prefixes for layout adaptation
5. Follow the milestone order: Shell → Auth → Dashboard → Tracked Accounts → Content → Watchlist → Profile → Settings
6. Each section's `tests.md` describes the expected UI behaviors — use these as acceptance criteria

## Go

Start with the Shell milestone. Build each milestone completely before moving to the next. Use the reference components as a guide for the visual design, but adapt the code to fit your chosen framework and architecture.
