# Content — UI Behavior Tests

## Page Header

- [ ] Shows "Content" title
- [ ] Subtitle shows counts: X photos, Y videos, Z carousels

## Toolbar Row 1

- [ ] Content type toggle: All, Photos, Videos, Carousels
- [ ] Platform toggle: All, Instagram, TikTok, Twitter
- [ ] Account dropdown with "All Accounts" default
- [ ] Date filter dropdown with presets: All Time, Last 24 Hours, Last 7 Days, Last 30 Days, Custom Range
- [ ] Active filter buttons have indigo highlight
- [ ] Select mode button (right side)

## Toolbar Row 2

- [ ] Engagement dropdown: All, >1%, >3%, >5%, >8%, Custom
- [ ] Views dropdown: All, >1K, >10K, >100K, >1M, Custom
- [ ] Active engagement filter has emerald highlight
- [ ] Active views filter has purple highlight

## Custom Filter Modals

- [ ] Date custom: From and To date inputs with Clear and Apply buttons
- [ ] Engagement custom: Number input with > prefix and % suffix, Clear and Apply
- [ ] Views custom: Number input with > prefix, Clear and Apply
- [ ] All modals have backdrop dismiss

## Content Grid

- [ ] Responsive grid: 2 cols default, 3 sm, 4 lg, 5 xl
- [ ] Items sorted by date descending
- [ ] Filters combine with AND logic

## Photo Cards

- [ ] Photo with image: shows full image
- [ ] Text-only photo: blurred avatar background with caption overlay
- [ ] Hover shows engagement overlay (likes, comments, shares counts)
- [ ] Bookmark button appears on hover (top-right)
- [ ] Saved items show filled bookmark icon
- [ ] Clicking bookmark calls `onSaveToWatchlist`

## Video Cards

- [ ] Shows thumbnail with duration badge (monospace, bottom-right)
- [ ] Play icon appears on hover
- [ ] "Video" type badge top-right

## Carousel Cards

- [ ] Shows active slide image
- [ ] Slide counter badge "N/M" top-left
- [ ] Filmstrip navigation at bottom on hover
- [ ] Filmstrip scrolls to center the active slide
- [ ] Clicking filmstrip thumbnail changes active slide
- [ ] "Carousel" type badge top-right

## Card Footer

- [ ] Caption (2-line clamp)
- [ ] Account avatar + @username (left)
- [ ] Platform dot indicator (right)

## Select Mode

- [ ] Clicking "Select" enters select mode
- [ ] Each card shows a checkbox (top-left)
- [ ] Clicking a card toggles selection (not detail)
- [ ] Selected cards have indigo border and ring
- [ ] Toolbar shows selection count, "Select All", "Clear" buttons
- [ ] "View Analysis" button appears when 2+ items selected
- [ ] Clicking "Exit Select" leaves select mode

## Combined Analysis Modal

- [ ] Shows "Combined Analysis" title with item count
- [ ] Average statistics grid (likes, comments, shares, engagement, reach, impressions, best time)
- [ ] Most engaged item with thumbnail, account, caption, and full stat grid
- [ ] Least engaged item with same layout
- [ ] Close button and backdrop dismiss

## Detail Page

- [ ] Back button "Back to Content" returns to grid
- [ ] Two-column layout: media left, stats right
- [ ] Photo detail: full-size image (or text-only display)
- [ ] Video detail: thumbnail with play button and duration badge
- [ ] Carousel detail: slide viewer with prev/next arrows and thumbnail strip
- [ ] Caption and account info below media
- [ ] Published date and time shown
- [ ] "View Original Post" button (indigo, opens in new tab)
- [ ] Download button (varies: Download Image/Video/Slide N)
- [ ] Save to Watchlist button (toggles saved state)
- [ ] Engagement stats: Likes, Comments, Shares
- [ ] Performance stats: Views (if available), Engagement %, Reach, Impressions
- [ ] Timing stats: Posted At, Best Time, Days Ago

## Empty State

- [ ] When no content matches filters: shows "No content matches your filters" message
