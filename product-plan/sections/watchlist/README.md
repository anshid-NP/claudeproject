# Watchlist Section

## Overview

The Watchlist section lets users save content from the Content page and organize it into custom groups. Users can browse saved items, filter by group, search by caption, and manage groups with names and colors. Clicking a saved item opens the same detail page as the Content section.

**Shell:** Yes

## User Flows

- View all saved content in a responsive card grid sorted by save date
- Filter by group using horizontal pill tabs
- View ungrouped items via the "Ungrouped" tab
- Search saved items by caption text
- Create a new group with name and color (8 color options)
- Edit a group's name and color via tab context menu
- Delete a group (items become ungrouped, not removed)
- Move a saved item to a different group via card context menu
- Remove a saved item from the watchlist via card context menu
- Click a saved item to open its full detail page (reuses Content detail page)

## Components

### WatchlistScreen
Main screen with header (title + search), group tab bar, content grid, and modals.

### WatchlistItemCard
Wraps the ContentCard component and adds group color dot (top-left) and context menu (Move to Group with submenu, Remove).

### GroupModal
Create/edit modal with group name input and 8-color circle picker (indigo, rose, emerald, amber, sky, violet, pink, teal).

### DeleteGroupConfirm
Confirmation dialog warning items will become ungrouped.

### SaveToWatchlistModal
Modal for saving content from Content section: group selection list, inline "New Group" creation, optional note textarea.

## Callback Props

| Callback | Trigger |
|----------|---------|
| onFilterGroup | Group tab clicked |
| onSearch | Search query changes |
| onRemoveFromWatchlist | Remove item from context menu |
| onMoveToGroup | Move item to group/ungrouped |
| onOpenCreateGroup | Click "+ New Group" tab button |
| onCloseCreateGroup | Close create group modal |
| onCreateGroup | Submit new group |
| onOpenEditGroup | Click Edit on group tab menu |
| onCloseEditGroup | Close edit group modal |
| onUpdateGroup | Submit group edits |
| onOpenDeleteGroupConfirm | Click Delete on group tab menu |
| onCloseDeleteGroupConfirm | Close delete confirmation |
| onDeleteGroup | Confirm group deletion |
| onOpenItemDetail | Click saved item to open detail |
| onCloseItemDetail | Back from detail page |

## Cross-Section Dependencies

- Imports `ContentCard` and `ContentDetailPage` from the Content section
- Imports `ContentItem` and `ContentAccount` types from the Content section
