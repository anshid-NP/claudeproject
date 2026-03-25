# ContentRadar — UI Design Handoff Package

This package contains everything needed to implement the ContentRadar UI: component source code, TypeScript interfaces, sample data, implementation instructions, and ready-to-use prompts for coding agents.

## Quick Start

### Option A: Full Implementation (One Shot)
1. Copy `prompts/one-shot-prompt.md` into your coding agent
2. Provide `product-overview.md` and `instructions/one-shot-instructions.md` as context
3. Let the agent build all milestones in sequence

### Option B: Section-by-Section (Incremental)
1. Copy `prompts/section-prompt.md` into your coding agent
2. Start with `instructions/incremental/01-shell.md`
3. After each milestone, move to the next numbered file

## What's Inside

```
product-plan/
├── README.md                          ← You are here
├── product-overview.md                ← Product summary and context
├── prompts/
│   ├── one-shot-prompt.md             ← Prompt for full implementation
│   └── section-prompt.md              ← Prompt template for incremental
├── design-system/
│   ├── tokens.css                     ← CSS custom properties
│   ├── tailwind-colors.md             ← Tailwind color usage guide
│   └── fonts.md                       ← Google Fonts setup
├── data-shapes/
│   ├── README.md                      ← Overview of UI data contracts
│   └── overview.ts                    ← Combined type reference
├── instructions/
│   ├── one-shot-instructions.md       ← All milestones combined
│   └── incremental/
│       ├── 01-shell.md
│       ├── 02-authentication.md
│       ├── 03-dashboard.md
│       ├── 04-tracked-accounts.md
│       ├── 05-content.md
│       ├── 06-watchlist.md
│       ├── 07-profile.md
│       └── 08-settings.md
├── shell/
│   ├── README.md                      ← Shell overview
│   └── components/                    ← Shell components
├── sections/
│   ├── authentication/
│   │   ├── README.md                  ← Section overview
│   │   ├── tests.md                   ← UI behavior specs
│   │   ├── types.ts                   ← TypeScript interfaces
│   │   ├── sample-data.json           ← Sample data
│   │   └── components/               ← React components
│   ├── dashboard/
│   ├── tracked-accounts/
│   ├── content/
│   ├── watchlist/
│   ├── profile/
│   └── settings/
```

## Design System

- **Colors:** Indigo (primary), Amber (secondary), Slate (neutral)
- **Typography:** Manrope (headings), Inter (body), JetBrains Mono (code)
- **Framework:** Tailwind CSS v4, React, TypeScript

## Implementation Sequence

1. Shell (sidebar navigation, layout)
2. Authentication (login, signup, forgot password)
3. Dashboard (stats, content rows, activity feed)
4. Tracked Accounts (add/manage accounts)
5. Content (unified feed with filtering)
6. Watchlist (save and organize content)
7. Profile (user info, tracked accounts summary)
8. Settings (appearance, account management)
