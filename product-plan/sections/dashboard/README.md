# Dashboard Section

## Overview

The Dashboard is the landing page of ContentRadar, providing an at-a-glance overview of tracked accounts, engagement metrics, top performing content, most recent posts, and a recent activity feed.

**Shell:** Yes

## User Flows

- View summary stats: total tracked accounts (active/paused), total content, total likes/comments/shares, average engagement rate
- Browse top performing content in a horizontal scrollable row sorted by engagement rate
- Browse most recent content in a horizontal scrollable row sorted by date
- View a recent activity feed with timestamped events
- Click any content card to navigate to that content's section

## Components

### DashboardScreen
Main screen with stats row, two content scroll rows, and activity feed sidebar.

### ContentCard
Compact content card for scroll rows showing thumbnail, type badge, platform badge, engagement/time badge, caption, and account info.

### ActivityFeed
List of recent activity events with colored icons and relative timestamps.

## Callback Props

| Callback | Trigger |
|----------|---------|
| onNavigateToContent | User clicks a content card |
| onNavigateToAccounts | User clicks the Accounts stat card |
| onNavigateToSection | User clicks "View all" on a content type |
