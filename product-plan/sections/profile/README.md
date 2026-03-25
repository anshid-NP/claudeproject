# Profile Section

## Overview

The Profile page displays the user's personal information in a two-column layout. The left column shows the avatar, name, email, bio, location, and member since date. The right column shows a compact list of tracked accounts (limited to 5) and a brief recent activity feed (limited to 5 events). The profile supports inline editing.

**Shell:** Yes

## User Flows

- View personal profile information: avatar, full name, email, bio, location, member since
- See up to 5 tracked accounts with avatar, username, and platform icon
- See up to 5 recent activity events with timestamps
- Click "View all" on tracked accounts to navigate to Tracked Accounts section
- Click "View all" on activity to navigate to Dashboard
- Click "Edit Profile" to enter inline edit mode
- Edit name, email, bio, location, and avatar inline
- Save or cancel edits

## Components

### ProfileScreen
Main screen with two-column layout. Left column: profile card with avatar, name, bio, info rows, and edit button. Right column: tracked accounts list and recent activity feed.

## Callback Props

| Callback | Trigger |
|----------|---------|
| onViewAllAccounts | Click "View all" on tracked accounts |
| onNavigateToDashboard | Click "View all" on activity |
| onEditProfile | Click "Edit Profile" button |
| onUpdateField | Change a field value in edit mode |
| onUploadAvatar | Click avatar overlay in edit mode |
| onSaveProfile | Click "Save" in edit mode |
| onCancelEdit | Click "Cancel" in edit mode |
