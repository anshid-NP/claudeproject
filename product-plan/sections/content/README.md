# Content Section

## Overview

The Content section provides a unified feed of all photos, videos, and carousels collected from tracked accounts. Users can filter by content type, platform, account, date, engagement rate, and view count. Clicking any item opens a detail page with full media, advanced statistics, and actions. Users can enter select mode to pick multiple items for combined analysis, and save content to the Watchlist.

**Shell:** Yes

## User Flows

- Browse all content in a responsive card grid sorted by date (newest first)
- Filter by content type (All, Photos, Videos, Carousels)
- Filter by platform (All, Instagram, TikTok, Twitter)
- Filter by tracked account via dropdown
- Filter by date using presets (Last 24h, 7d, 30d) or custom date range modal
- Filter by minimum engagement rate using presets (>1%, >3%, >5%, >8%) or custom modal
- Filter by minimum views using presets (>1K, >10K, >100K, >1M) or custom modal
- Enter select mode to pick multiple items
- View combined analysis (average stats, most/least engaged) for 2+ selected items
- Click a card to open detail page with full media, stats, and actions
- View original post on source platform (new tab)
- Download image, video, or carousel slide
- Save/unsave content to Watchlist via bookmark icon

## Components

### ContentScreen
Main screen with toolbar (2 rows of filters), select mode controls, content grid, and modals for custom filters and combined analysis.

### ContentCard
Content card with thumbnail area (photo/video/carousel-specific rendering), hover engagement overlay, select checkbox, bookmark button, type badge, caption, account info, and platform dot.

### ContentDetailPage
Two-column detail view: left column has media viewer + caption/account, right column has action buttons (View Original, Download, Save to Watchlist) + stat sections (Engagement, Performance, Timing).

### CombinedAnalysisModal
Modal showing average statistics, most engaged item, and least engaged item for selected content.

## Callback Props

| Callback | Trigger |
|----------|---------|
| onFilterContentType | Content type filter changes |
| onFilterPlatform | Platform filter changes |
| onFilterAccount | Account dropdown changes |
| onFilterDateRange | Date range changes |
| onToggleSelectMode | Enter/exit select mode |
| onToggleItemSelection | Toggle individual item selection |
| onSelectAll | Select all visible items |
| onClearSelection | Clear all selections |
| onOpenCombinedAnalysis | Open combined analysis modal |
| onCloseCombinedAnalysis | Close combined analysis |
| onOpenItemDetail | Click card to open detail |
| onCloseItemDetail | Back from detail page |
| onSaveToWatchlist | Save/unsave content |

## Content Card Variants

### Photo Cards
- With image: shows full image, hover engagement overlay
- Text-only (no image): blurred account avatar background with caption text overlay

### Video Cards
- Shows thumbnail with duration badge (bottom-right, monospace)
- Play icon on hover
- "Video" type badge (top-right)

### Carousel Cards
- Shows active slide with filmstrip navigation at bottom
- Slide counter badge (top-left, e.g., "1/6")
- "Carousel" type badge
- Filmstrip: horizontal scrollable thumbnail strip with centered active slide
