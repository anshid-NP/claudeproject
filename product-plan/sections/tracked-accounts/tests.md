# Tracked Accounts — UI Behavior Tests

## Header

- [ ] Shows "Tracked Accounts" title
- [ ] Subtitle shows total count with active/paused breakdown
- [ ] "Add Account" button with plus icon

## Toolbar

- [ ] Search input with search icon placeholder "Search accounts..."
- [ ] Platform filter toggle group: All, Instagram, TikTok, Twitter
- [ ] Status filter toggle group: All, Active, Paused
- [ ] View toggle: card grid icon and table list icon
- [ ] Active filter option is highlighted with indigo background

## Card View

- [ ] Accounts display in a responsive grid (1/2/3/4 cols)
- [ ] Each card shows platform icon, status indicator (play/pause), context menu
- [ ] Card shows avatar, display name, @username
- [ ] Stats row: followers (K/M format), posts tracked, last active date
- [ ] Tags displayed as indigo pills below stats
- [ ] Paused accounts have reduced opacity and grayscale avatar
- [ ] Context menu appears on hover (three-dot button)
- [ ] Context menu: Pause/Resume, Edit, Remove (with divider before Remove)
- [ ] Remove option is red colored
- [ ] Hovering card shows indigo border and shadow

## Table View

- [ ] Columns: Account, Platform, Status, Followers (sortable), Posts (sortable), Last Active, Actions
- [ ] Sortable columns show sort direction arrows
- [ ] Clicking a sortable header cycles: desc -> asc -> unsorted
- [ ] Active sort column header is indigo colored
- [ ] Status shown as colored pill (emerald Active, amber Paused)
- [ ] Context menu on row hover

## Add Account Modal

- [ ] Opens when "Add Account" is clicked
- [ ] Platform selection: 3 selectable cards (Instagram, TikTok, Twitter)
- [ ] Selected platform highlighted with indigo border and ring
- [ ] Username input with @ prefix
- [ ] Enter key submits the form
- [ ] "Add Account" button disabled when username is empty
- [ ] Cancel button closes modal
- [ ] Backdrop click closes modal

## Remove Confirmation

- [ ] Shows warning icon and "Remove Account" heading
- [ ] Message includes the @username being removed
- [ ] Cancel and Remove buttons (Remove is red)
- [ ] Backdrop click calls cancel

## Empty State

- [ ] When no accounts exist: shows illustration, "No tracked accounts yet" message, and "Add Your First Account" button
- [ ] When filters return no results: shows "No accounts match your filters" message

## Filtering

- [ ] Search filters by username and display name (case-insensitive)
- [ ] Platform filter limits to selected platform
- [ ] Status filter limits to active or paused
- [ ] Filters combine (AND logic)
