# Dashboard — UI Behavior Tests

## Stats Row

- [ ] Displays 6 stat cards in a responsive grid (2 cols mobile, 3 cols sm, 6 cols lg)
- [ ] Accounts card shows total with active/paused breakdown subtitle
- [ ] Content card shows combined total with P/V/C breakdown
- [ ] Likes card shows formatted count (K/M suffixes)
- [ ] Comments card shows formatted count
- [ ] Shares card shows formatted count
- [ ] Avg. Engagement card shows percentage value
- [ ] Accounts card is clickable and calls `onNavigateToAccounts`
- [ ] Each stat card has a colored icon badge

## Top Performing Scroll Row

- [ ] Shows "Top Performing" heading with emerald trend icon
- [ ] "View all" link is visible on the right
- [ ] Content cards are displayed in a horizontal scrollable row
- [ ] Each card shows thumbnail, type badge (post/video/carousel icon), platform badge
- [ ] Each card shows an engagement rate badge (emerald, bottom-right)
- [ ] Each card shows caption (2-line clamp) and account avatar + username
- [ ] Clicking a card calls `onNavigateToContent` with the item
- [ ] Left/right scroll arrows appear when scroll is possible
- [ ] Scroll arrows have gradient fade effects

## Most Recent Scroll Row

- [ ] Shows "Most Recent" heading with indigo activity icon
- [ ] Content cards show relative time badge instead of engagement
- [ ] Cards are sorted by publish date (newest first)
- [ ] Same click behavior as top performing

## Activity Feed

- [ ] Displays in a sidebar card on desktop (lg:w-80)
- [ ] Each event shows a colored icon, message, and relative timestamp
- [ ] Event types: new_post (indigo), account_added (emerald), account_paused (amber), account_resumed (sky)
- [ ] Events are listed in chronological order (newest first)

## Responsive

- [ ] On mobile, activity feed stacks below the content rows
- [ ] Stats grid collapses to 2 columns on mobile
- [ ] Scroll rows are horizontally scrollable at all breakpoints
