# Milestone 7: Profile

## Goal

Build the user profile page with personal info, tracked accounts summary, and recent activity.

## What to Build

### Two-Column Layout
- **Left column (280px):** Profile card
- **Right column (flex-1):** Tracked accounts + Recent activity
- On mobile: stack vertically

### Profile Card (Left)
- Large avatar (96px, rounded-full, ring-4)
- Full name (Manrope, xl, bold)
- Bio text (if present, centered)
- Info rows with icons:
  - Email (Mail icon)
  - Location (MapPin icon) — only if present
  - Member since (Calendar icon) — formatted as "Month Year"
- "Edit Profile" button at bottom

### Edit Mode
When "Edit Profile" is clicked:
- Avatar gets camera overlay (clicking calls `onUploadAvatar`)
- Name becomes text input with indigo underline
- Bio becomes textarea with border
- Email becomes editable input
- Location becomes editable input with "Add location" placeholder
- Member since remains read-only
- Buttons change to Cancel + Save
- Save shows loading spinner when `isSaving` is true
- Validation errors below fields

### Tracked Accounts (Right, Top)
Card with:
- "Tracked Accounts" heading + "View all" link (navigates to Tracked Accounts)
- Compact list of up to 5 accounts
- Each row: avatar (36px), display name, @username, platform icon
- Hover state on rows

### Recent Activity (Right, Bottom)
Card with:
- "Recent Activity" heading + "View all" link (navigates to Dashboard)
- Up to 5 timestamped events
- Colored icons by event type
- Message + relative timestamp

## Acceptance Criteria

See `sections/profile/tests.md` for the complete checklist.
