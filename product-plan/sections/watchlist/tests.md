# Watchlist — UI Behavior Tests

## Header

- [ ] Shows "Watchlist" title
- [ ] Subtitle shows total saved items count and group count
- [ ] Search input "Search saved content..."

## Group Tab Bar

- [ ] "All Saved" tab shows total count, active by default
- [ ] One tab per group with color dot, name, and item count
- [ ] "Ungrouped" tab appears when ungrouped items exist, with count
- [ ] "+ New Group" button with dashed border
- [ ] Group tabs have a small menu button for Edit and Delete
- [ ] Active tab has indigo highlight
- [ ] Tabs are horizontally scrollable on overflow

## Group Tab Menu

- [ ] Right-click or menu button click opens context menu
- [ ] Menu shows Edit and Delete options
- [ ] Delete option is red colored
- [ ] Clicking Edit opens GroupModal in edit mode
- [ ] Clicking Delete opens DeleteGroupConfirm

## Content Grid

- [ ] Same responsive grid as Content section (2/3/4/5 cols)
- [ ] Each card wraps ContentCard component
- [ ] Group color dot indicator on top-left of card
- [ ] Context menu on hover (top-right): Move to Group (submenu), Remove
- [ ] Move submenu lists all groups + Ungrouped; current group is highlighted
- [ ] Remove option is red with divider
- [ ] Clicking card calls `onOpenItemDetail` to open Content detail page

## Group Modal (Create/Edit)

- [ ] Title: "New Group" for create, "Edit Group" for edit
- [ ] Group name text input with placeholder
- [ ] 8-color circle picker: indigo, rose, emerald, amber, sky, violet, pink, teal
- [ ] Selected color has ring and scale effect
- [ ] Cancel and Create/Save buttons
- [ ] Create/Save disabled when name is empty
- [ ] Edit mode pre-fills existing name and color

## Delete Group Confirmation

- [ ] Shows red warning icon
- [ ] Title includes group name in quotes
- [ ] Warning: "Items in this group will become ungrouped"
- [ ] Cancel and Delete buttons (Delete is red)
- [ ] Backdrop click cancels

## Save to Watchlist Modal (used from Content section)

- [ ] Title: "Save to Watchlist"
- [ ] Group selection list with "No group" + all existing groups with color dots
- [ ] Selected group highlighted with indigo background
- [ ] Inline "New Group" creation: name input + Add button
- [ ] Optional note textarea
- [ ] Cancel and Save buttons

## Empty States

- [ ] No saved content: bookmark icon, "No saved content yet", helpful message
- [ ] No items in filter: "No items in this view", suggestion to try different group

## Search

- [ ] Filters saved items by caption text (case-insensitive)
- [ ] Works in combination with group filter
