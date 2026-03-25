# Milestone 3: Dashboard

## Goal

Build the main dashboard page with stats overview, top performing content scroll row, most recent content scroll row, and recent activity feed.

## What to Build

### Stats Row
A responsive grid (2 cols mobile, 3 sm, 6 lg) of stat cards:
1. **Accounts** — total count, "X active, Y paused" subtitle, clickable (navigates to Tracked Accounts)
2. **Content** — sum of posts+videos+carousels, "XP, YV, ZC" subtitle
3. **Likes** — formatted count (K/M suffix)
4. **Comments** — formatted count
5. **Shares** — formatted count
6. **Avg. Engagement** — percentage value

Each card has a colored icon badge:
- Accounts: indigo, Comments: sky, Likes: rose, Shares: amber, Content: violet, Engagement: emerald

### Content Scroll Rows
Two horizontal scrollable rows:

**Top Performing:** Sorted by engagement rate (highest first). Each compact card (176px wide) shows:
- Thumbnail (square aspect ratio)
- Content type icon badge (top-left)
- Platform badge (top-right): IG (purple gradient), TK (dark/white), X (sky)
- Engagement rate badge (bottom-right, emerald)
- Caption (2-line clamp)
- Account avatar + @username

**Most Recent:** Same layout but sorted by date and shows relative time badge instead of engagement.

Both rows have:
- Left/right scroll arrows with gradient fade
- Arrow visibility based on scroll position
- "View all" link in the header

### Activity Feed
A sidebar (320px on desktop) with timestamped events:
- Event types with colored icons: new_post (indigo), account_added (emerald), account_paused (amber), account_resumed (sky)
- Message text + relative timestamp

## Layout

Desktop: Content rows on the left (flex-1), activity feed on the right (w-80).
Mobile: Activity feed stacks below content rows.

## Acceptance Criteria

See `sections/dashboard/tests.md` for the complete checklist.
