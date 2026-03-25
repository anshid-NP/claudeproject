# Milestone 4: Tracked Accounts

## Goal

Build the tracked accounts management page with card/table views, search, filters, and CRUD operations.

## What to Build

### Page Header
- "Tracked Accounts" title
- Subtitle: "N accounts monitored, X active, Y paused"
- "Add Account" button (indigo, with plus icon)

### Toolbar
- **Search:** Input with search icon, filters by username and display name
- **Platform filter:** Toggle group (All, Instagram, TikTok, Twitter)
- **Status filter:** Toggle group (All, Active, Paused)
- **View toggle:** Card grid icon / Table list icon

### Card Grid View
Responsive grid (1/2/3/4 cols). Each card:
- Platform icon + status indicator (play/pause) + context menu (top row)
- Avatar + display name + @username
- Stats: followers (K/M format), posts tracked, last active date
- Tags as indigo pills
- Paused accounts: 75% opacity, grayscale avatar
- Context menu (appears on hover): Pause/Resume, Edit, (divider), Remove (red)

### Table View
Columns: Account (avatar + name), Platform (icon), Status (colored pill), Followers (sortable), Posts (sortable), Last Active, Actions (context menu).
- Sortable headers cycle: desc → asc → unsorted
- Active sort header highlighted in indigo

### Add Account Modal
- Platform selection: 3 selectable cards with icons (Instagram, TikTok, Twitter)
- Username input with @ prefix
- Enter key submits
- Add Account button disabled when empty
- Cancel button

### Remove Confirmation Dialog
- Red warning icon
- "Remove Account" heading
- "Are you sure you want to stop tracking @username?" message
- Cancel + Remove (red) buttons

### Empty States
- No accounts: illustration + "No tracked accounts yet" + "Add Your First Account" button
- No filter results: "No accounts match your filters" message

## Acceptance Criteria

See `sections/tracked-accounts/tests.md` for the complete checklist.
