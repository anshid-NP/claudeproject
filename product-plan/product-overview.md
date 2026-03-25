# ContentRadar — Product Overview

## Description

ContentRadar is a social media monitoring tool that lets users track Instagram, TikTok, and Twitter accounts in one place. It aggregates content from tracked accounts into organized feeds — photos, videos, and carousels — each with clear platform and profile indicators, along with engagement stats.

## Problems Solved

1. **Scattered Content Monitoring** — Aggregates content from Instagram, TikTok, and Twitter into a single dashboard
2. **No Unified View** — Normalizes content into consistent, filterable views by content type
3. **Missing Competitor Posts** — Keeps a persistent, organized record of all content with engagement stats
4. **Context Switching** — Labels every item with platform icons and profile photos for instant recognition

## Key Features

- Secure authentication with signup, login, and forgot password flow
- Add and manage tracked accounts from Instagram, TikTok, and Twitter
- Unified content feed with photos, videos, and carousels
- Advanced filtering by type, platform, account, date, engagement, and views
- Content detail page with full media, stats, and actions
- Save content to watchlist with custom groups
- Basic engagement stats (likes, comments, views, shares) on each item
- User profile page
- Settings for appearance and account management

## Sections (Implementation Order)

| # | Section | Shell | Description |
|---|---------|-------|-------------|
| 1 | Authentication | No | Login, signup, forgot password with split-screen layout |
| 2 | Dashboard | Yes | Stats, top performing content, recent content, activity feed |
| 3 | Tracked Accounts | Yes | Add/manage monitored social accounts |
| 4 | Content | Yes | Unified feed with filtering, detail page, select mode |
| 5 | Watchlist | Yes | Save and organize content into groups |
| 6 | Profile | Yes | User info, tracked accounts, activity |
| 7 | Settings | Yes | Appearance and account management |

## Core Entities

- **User** — Registered user with auth credentials, profile info, and preferences
- **TrackedAccount** — Social media account being monitored (username, platform, status, stats)
- **ContentItem** — Discriminated union of PhotoContent, VideoContent, CarouselContent
- **ContentAccount** — Account reference on content items (id, username, avatar, platform)
- **ContentStats** — Engagement and analytics (likes, comments, shares, views, reach, impressions)
- **WatchlistGroup** — Named group with color for organizing saved content
- **WatchlistItem** — Saved reference to content, optionally in a group
- **Platform** — instagram | tiktok | twitter

## Design System

### Colors
- **Primary:** Indigo (buttons, active states, links, accents)
- **Secondary:** Amber (highlights, warnings, secondary indicators)
- **Neutral:** Slate (backgrounds, borders, text)

### Typography
- **Headings:** Manrope (bold, tracking-tight)
- **Body:** Inter (regular, clean readability)
- **Monospace:** JetBrains Mono (OTP codes, durations, stats)

### Framework
- Tailwind CSS v4 (no tailwind.config.js)
- React with TypeScript
- Lucide React for icons
- Light and dark mode throughout (dark: variants)
- Mobile responsive (sm:, md:, lg:, xl: breakpoints)
