# Tracked Accounts Section

## Overview

The Tracked Accounts section allows users to add, view, and manage the social media accounts they monitor across Instagram, TikTok, and Twitter. Users can toggle between card and table views, search and filter accounts, and perform actions like pausing or removing accounts.

**Shell:** Yes

## User Flows

- View all tracked accounts in card grid or table view
- Toggle between card and table views
- Add a new account via modal (select platform, enter username)
- Search accounts by username/display name
- Filter by platform (All, Instagram, TikTok, Twitter)
- Filter by status (All, Active, Paused)
- Sort table by followers or posts tracked (click column header)
- Pause/resume tracking via context menu
- Edit notes/tags via context menu
- Remove account via context menu (with confirmation dialog)

## Components

### TrackedAccountsScreen
Main screen with header (count + Add button), toolbar (search, filters, view toggle), and card grid or table.

### AccountCard
Card view for a tracked account showing avatar, name, username, platform icon, status indicator, followers, posts tracked, last active date, and tags. Context menu on hover for actions.

### AccountTableRow
Table row with the same data in columnar format plus context menu.

### AddAccountModal
Modal dialog with platform selection (3 radio-style buttons) and username input.

### RemoveConfirmDialog
Confirmation dialog before permanently removing an account.

### PlatformBadge / PlatformIcon
Platform indicator components (Instagram gradient, TikTok black/white, Twitter sky).

## Callback Props

| Callback | Trigger |
|----------|---------|
| onChangeViewMode | Toggle card/table view |
| onSearch | Search query changes |
| onFilterPlatform | Platform filter changes |
| onFilterStatus | Status filter changes |
| onOpenAddModal | Click "Add Account" button |
| onCloseAddModal | Close the add modal |
| onAddAccount | Submit new account form |
| onPauseAccount | Pause tracking |
| onResumeAccount | Resume tracking |
| onEditAccount | Save notes/tags edit |
| onRequestRemove | Initiate removal (opens confirm) |
| onConfirmRemove | Confirm removal |
| onCancelRemove | Cancel removal dialog |
