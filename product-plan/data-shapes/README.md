# UI Data Contracts

This directory contains the TypeScript interfaces that define what data ContentRadar's UI components expect. These are **UI data contracts** — they describe the shape of data that gets passed to components via props.

## Overview

Each section has its own `types.ts` file in `sections/[id]/types.ts`. The `overview.ts` file in this directory combines all data interfaces (excluding Props interfaces) for a quick reference.

## Key Interfaces

### Authentication
- `User` — Registered user (id, name, email, avatar)
- `LoginFormData`, `SignupFormData`, `ForgotPasswordFormData` — Form states
- `ValidationErrors` — Field-level validation errors

### Dashboard
- `DashboardStats` — Aggregated metrics (accounts, content counts, engagement)
- `ContentItem` — Unified content item for scroll rows
- `ActivityEvent` — Recent activity events

### Tracked Accounts
- `TrackedAccount` — Monitored social account with stats and metadata
- `AddAccountForm`, `EditAccountForm` — Form data for CRUD operations

### Content
- `PhotoContent`, `VideoContent`, `CarouselContent` — Discriminated union members
- `ContentItem` — Union type of all content types
- `ContentAccount` — Account reference on content
- `ContentStats` — Engagement and analytics data
- `CombinedContentAnalysis` — Aggregated stats for selected items

### Watchlist
- `WatchlistGroup` — Named group with color
- `WatchlistItem` — Saved content reference with optional group

### Profile
- `UserProfile` — User's personal information
- `TrackedAccountSummary` — Compact account display
- `ActivityEvent` — Recent activity

### Settings
- `AppearanceSettings` — Theme preference
- `PasswordChangeForm` — Password change fields

## Notes

- Props interfaces (e.g., `DashboardProps`, `ContentProps`) are included in the section types files but excluded from `overview.ts` since they are implementation-specific
- The Watchlist section imports `ContentItem` and `ContentAccount` from the Content section
- Platform type (`'instagram' | 'tiktok' | 'twitter'`) is defined in multiple sections — keep them in sync
