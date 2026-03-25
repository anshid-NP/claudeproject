# Milestone 6: Watchlist

## Goal

Build the watchlist page for organizing saved content into color-coded groups.

## What to Build

### Page Header
- "Watchlist" title
- Subtitle: "N saved items in M groups"
- Search input: "Search saved content..."

### Group Tab Bar
Horizontal scrollable pills:
- "All Saved" tab (default, shows total count)
- One pill per group: color dot + name + item count + menu button
- "Ungrouped" tab (appears when ungrouped items exist)
- "+ New Group" button (dashed border)

**Group tab menu:** Right-click or menu button → Edit, Delete (red). Edit opens GroupModal. Delete opens DeleteGroupConfirm.

### Content Grid
Same responsive grid as Content section (2/3/4/5 cols). Each card:
- Wraps the ContentCard component from Content section
- Adds group color dot (top-left, 10px circle with white ring)
- Adds context menu on hover (top-right):
  - "Move to Group" with submenu listing all groups + Ungrouped (current group highlighted)
  - "Remove" (red, with divider above)

Clicking a card opens the Content detail page (reused from Content section).

### GroupModal (Create/Edit)
- Title: "New Group" or "Edit Group"
- Name input with placeholder "e.g. Competitor Analysis"
- 8-color picker: indigo, rose, emerald, amber, sky, violet, pink, teal
- Selected color: ring + scale effect, others: 60% opacity
- Cancel + Create/Save buttons (Save disabled when name empty)
- Edit mode pre-fills name and color

### DeleteGroupConfirm
- Red warning icon
- "Delete [GroupName]?" heading
- Warning: items become ungrouped, not deleted
- Cancel + Delete (red) buttons

### SaveToWatchlistModal (triggered from Content section)
- Group selection list: "No group" + each group with color dot
- Inline "+ New Group" creation (name input + Add button)
- Optional note textarea
- Cancel + Save buttons

## Cross-Section Integration

This section reuses two components from the Content section:
- `ContentCard` — for rendering saved items in the grid
- `ContentDetailPage` — for the item detail view

Ensure these components are accessible/importable from the Watchlist section.

## Empty States
- No saved content: bookmark icon + "No saved content yet" + "Save content from the Content page"
- No items in filter: "No items in this view" + suggestion

## Acceptance Criteria

See `sections/watchlist/tests.md` for the complete checklist.
