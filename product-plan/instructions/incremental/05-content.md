# Milestone 5: Content

## Goal

Build the unified content feed with advanced filtering, content detail page, select mode with combined analysis, and watchlist save integration.

## What to Build

### Toolbar (2 rows)
**Row 1:**
- Content type toggle: All, Photos, Videos, Carousels
- Platform toggle: All, Instagram, TikTok, Twitter
- Account dropdown (select): All Accounts + each tracked account
- Date filter dropdown: All Time, Last 24 Hours, Last 7 Days, Last 30 Days, Custom Range
- Select mode button (right side)

**Row 2:**
- Engagement filter dropdown: All, >1%, >3%, >5%, >8%, Custom
- Views filter dropdown: All, >1K, >10K, >100K, >1M, Custom

**Dropdown behavior:** Presets select instantly. "Custom" opens a modal with input fields, Clear and Apply buttons. Active filters show colored highlights (indigo for date, emerald for engagement, purple for views).

### Content Grid
Responsive grid (2/3/4/5 cols), sorted by date descending.

**Photo cards:** Full image, or text-only (blurred avatar bg + caption overlay). Hover shows engagement overlay (likes/comments/shares). Bookmark button on hover.

**Video cards:** Thumbnail + duration badge (monospace, bottom-right) + play icon on hover + "Video" type badge.

**Carousel cards:** Active slide + slide counter (top-left) + filmstrip navigation (bottom, horizontal scroll with centered active) + "Carousel" badge.

**Card footer:** Caption (2-line clamp), account avatar + @username (left), platform dot (right).

### Select Mode
- Toggle button changes to "Exit Select"
- Cards show checkbox (top-left), clicking toggles selection
- Toolbar shows: selection count, Select All, Clear buttons
- "View Analysis" button appears when 2+ selected
- Combined Analysis modal: average stats grid, most engaged item (with thumbnail + full stats), least engaged item

### Content Detail Page
Two-column layout (media left 1fr, stats right 360px):

**Left:**
- Back button "Back to Content"
- Media viewer (photo full-size, video thumbnail with play, carousel with prev/next arrows and thumbnail strip)
- Caption + account info + publish date/time

**Right:**
- View Original Post (indigo button, opens in new tab)
- Download button (Image/Video/Slide N)
- Save to Watchlist button (toggles saved state)
- Engagement section: Likes, Comments, Shares
- Performance section: Views, Engagement %, Reach, Impressions
- Timing section: Posted At, Best Time, Days Ago

### Watchlist Integration
- Bookmark icon on card hover (filled when saved)
- Save to Watchlist button on detail page
- Clicking either calls `onSaveToWatchlist`

## Acceptance Criteria

See `sections/content/tests.md` for the complete checklist.
