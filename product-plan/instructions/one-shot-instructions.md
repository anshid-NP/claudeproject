# ContentRadar — Full Implementation Instructions

This document contains all 8 milestones for implementing the ContentRadar UI. Build them in order: Shell, Authentication, Dashboard, Tracked Accounts, Content, Watchlist, Profile, Settings.

## Design System Reference

- **Colors:** Indigo (primary), Amber (secondary), Slate (neutral)
- **Typography:** Manrope (headings), Inter (body), JetBrains Mono (mono)
- **CSS:** Tailwind CSS v4 with `dark:` variants for dark mode
- **Icons:** Lucide React
- **Responsive:** Mobile-first with sm/md/lg/xl breakpoints
- **Components:** All props-based, no direct data imports

---

## Milestone 1: Application Shell

### Goal

Build the persistent sidebar navigation layout that wraps all sections (except Authentication).

### What to Build

#### AppShell Component
A layout wrapper with a fixed sidebar and a main content area.

**Behavior:**
- Sidebar is 240px wide when expanded, 64px when collapsed
- User can toggle between expanded and collapsed via a button at the bottom
- On tablet (md to lg), sidebar auto-collapses to icon-only mode
- On mobile (< md), sidebar is hidden; a hamburger button opens it as an overlay
- Mobile overlay has a dark backdrop that closes sidebar on click

#### MainNav Component
The sidebar content: logo, navigation items, and collapse toggle.

**Navigation Items:**
| Label | Icon | Route |
|-------|------|-------|
| Dashboard | LayoutDashboard | /dashboard |
| Tracked Accounts | Users | /tracked-accounts |
| Content | Library | /content |
| Watchlist | Bookmark | /watchlist |
| Profile | User | /profile |
| Settings | Settings | /settings |

**Logo:** Indigo rounded-lg square (32px) with "CR" text, "ContentRadar" label next to it (hidden when collapsed).

**Active State:** Indigo-50 background (light) or indigo-950/50 (dark), indigo text and icon.

**Hover State:** Slate-100 (light) or slate-800 (dark) background.

#### UserMenu Component
At the bottom of the sidebar: user avatar (or initials fallback), name, and a dropdown with "Log out" button.

- In collapsed mode, shows avatar only
- Dropdown appears above the user row
- In collapsed mode, dropdown appears to the right of the sidebar

#### MobileMenuButton
A hamburger button fixed to the top-left corner, visible only on mobile (< md).

### Design Specs

- Sidebar background: slate-50 (light), slate-900 (dark)
- Sidebar border: slate-200 (light), slate-800 (dark)
- Font: Manrope for nav labels, Inter for user name and collapse text
- Icons: Lucide React
- Transitions: 200ms ease-in-out for sidebar width and content margin

### Acceptance Criteria

- [ ] Sidebar renders with all 6 navigation items
- [ ] Clicking a nav item navigates to the correct route
- [ ] Active route is highlighted
- [ ] Collapse toggle switches between expanded and icon-only
- [ ] Auto-collapse works on tablet viewport
- [ ] Mobile hamburger opens overlay sidebar
- [ ] User menu shows name and avatar
- [ ] Logout dropdown works
- [ ] Light and dark mode supported

---

## Milestone 2: Authentication

### Goal

Build the login, signup, and forgot password flows. Authentication screens do NOT use the shell — they are standalone full-screen layouts.

### What to Build

#### Split-Screen Layout
- Left side: BrandingPanel (indigo gradient, logo, tagline, platform pills). Hidden on mobile.
- Right side: Form area, centered with max-w-md.

#### Login View
- Email input (placeholder: "you@example.com")
- Password input with show/hide toggle
- "Remember me" checkbox
- "Forgot password?" link
- "Sign In" button (indigo, full-width)
- Loading state: spinner + "Signing in..."
- "Don't have an account? Sign up" link
- Field-level validation error messages

#### Signup View
- Full Name, Email, Password, Confirm Password inputs
- Terms and Conditions checkbox with hyperlink (opens in new tab)
- "Create Account" button — always enabled visually
- If T&C not accepted, clicking Create Account shows a TermsPopup modal
- TermsPopup: amber warning icon, message, "Got it" dismiss button
- Loading state: spinner + "Creating account..."
- "Already have an account? Log in" link

#### Forgot Password Flow
- **Step 1 (email):** Email input + "Send Verification Code" button
- **Step 2 (otp):** 6 individual digit inputs (monospace font), auto-focus next on input. "Verify Code" button.
- **Step 3 (new-password):** New Password + Confirm fields. "Reset Password" button.
- "Back to login" link with arrow icon at top
- Each step has its own heading and description

#### Success Message
- Green emerald banner at the top of the form area (shown after password reset)

### Design Specs

- BrandingPanel: indigo-950 to indigo-800 gradient, radial glow, grid pattern, floating orbs
- Logo: Radar icon (amber) in white/10 backdrop square
- Form inputs: rounded-xl, indigo focus ring
- Primary button: indigo-600, hover indigo-700
- Error text: red-500 (xs size)
- OTP inputs: 48x56px, JetBrains Mono font

---

## Milestone 3: Dashboard

### Goal

Build the main dashboard page with stats overview, top performing content scroll row, most recent content scroll row, and recent activity feed.

### What to Build

#### Stats Row
A responsive grid (2 cols mobile, 3 sm, 6 lg) of stat cards:
1. **Accounts** — total count, "X active, Y paused" subtitle, clickable
2. **Content** — sum of posts+videos+carousels, "XP, YV, ZC" subtitle
3. **Likes** — formatted count (K/M suffix)
4. **Comments** — formatted count
5. **Shares** — formatted count
6. **Avg. Engagement** — percentage value

Each card has a colored icon badge: Accounts (indigo), Content (violet), Likes (rose), Comments (sky), Shares (amber), Engagement (emerald).

#### Content Scroll Rows
Two horizontal scrollable rows of compact cards (176px wide):

**Top Performing:** Sorted by engagement rate. Shows thumbnail, type icon badge, platform badge, engagement rate badge (emerald), caption (2-line clamp), account avatar + @username.

**Most Recent:** Same layout, sorted by date, shows relative time badge instead of engagement.

Both have left/right scroll arrows with gradient fade and "View all" link.

#### Activity Feed
Sidebar card (320px on desktop) with timestamped events. Event types with colored icons: new_post (indigo), account_added (emerald), account_paused (amber), account_resumed (sky).

### Layout

Desktop: Content rows left (flex-1), activity feed right (w-80). Mobile: stacked.

---

## Milestone 4: Tracked Accounts

### Goal

Build the tracked accounts management page with card/table views, search, filters, and CRUD operations.

### What to Build

#### Page Header
"Tracked Accounts" title, count subtitle, "Add Account" button.

#### Toolbar
Search input, platform filter toggle, status filter toggle, view toggle (card/table).

#### Card Grid View
Responsive grid. Each card: platform icon, status indicator, context menu (Pause/Resume, Edit, Remove), avatar, name, @username, followers/posts/last active stats, tags as pills. Paused = 75% opacity + grayscale.

#### Table View
Columns: Account, Platform, Status (pill), Followers (sortable), Posts (sortable), Last Active, Actions. Sort cycle: desc → asc → unsorted.

#### Add Account Modal
Platform selection (3 cards), username input with @, Enter submits, disabled when empty.

#### Remove Confirmation
Warning icon, message with @username, Cancel + Remove (red) buttons.

#### Empty States
No accounts: illustration + CTA. No filter results: message.

---

## Milestone 5: Content

### Goal

Build the unified content feed with advanced filtering, content detail page, select mode with combined analysis, and watchlist save integration.

### What to Build

#### Toolbar (2 rows)
Row 1: Content type toggle, platform toggle, account dropdown, date dropdown, select mode button.
Row 2: Engagement dropdown, views dropdown.

Dropdown behavior: Presets select instantly, "Custom" opens modal. Active filters show colored highlights.

#### Content Grid
Responsive grid (2/3/4/5 cols), sorted by date descending.

Photo cards: Full image or text-only variant. Video cards: Thumbnail + duration + play icon + "Video" badge. Carousel cards: Active slide + counter + filmstrip + "Carousel" badge.

Hover: engagement overlay (likes/comments/shares), bookmark button.

#### Select Mode
Checkbox on cards, selection count, Select All, Clear, "View Analysis" (2+ items). Combined Analysis modal: average stats, most/least engaged items.

#### Content Detail Page
Two-column: media viewer (photo/video/carousel) left, actions + stats right. Actions: View Original (new tab), Download, Save to Watchlist. Stats sections: Engagement, Performance, Timing.

---

## Milestone 6: Watchlist

### Goal

Build the watchlist page for organizing saved content into color-coded groups.

### What to Build

#### Page Header
"Watchlist" title, count subtitle, search input.

#### Group Tab Bar
Horizontal scrollable pills: "All Saved", group tabs (color dot + name + count + menu), "Ungrouped" (if exists), "+ New Group" (dashed).

Group tab menu: Edit, Delete (red).

#### Content Grid
Same grid as Content section. Each card wraps ContentCard and adds group color dot (top-left) and context menu (Move to Group submenu, Remove).

#### GroupModal (Create/Edit)
Name input, 8-color picker (indigo, rose, emerald, amber, sky, violet, pink, teal). Selected: ring + scale. Cancel + Create/Save.

#### DeleteGroupConfirm
Warning about items becoming ungrouped. Cancel + Delete.

#### SaveToWatchlistModal
Group selection list, inline "+ New Group", optional note, Cancel + Save.

#### Cross-Section Integration
Reuses ContentCard and ContentDetailPage from Content section.

---

## Milestone 7: Profile

### Goal

Build the user profile page with personal info, tracked accounts summary, and recent activity.

### What to Build

#### Two-Column Layout
Left (280px): Profile card. Right (flex-1): Tracked accounts + activity. Mobile: stacked.

#### Profile Card
Avatar (96px), name, bio, info rows (email, location, member since), "Edit Profile" button.

#### Edit Mode
Camera overlay on avatar, editable name/email/bio/location, Cancel + Save buttons, validation errors.

#### Tracked Accounts
Compact list of up to 5 accounts (avatar, name, @username, platform icon). "View all" link.

#### Recent Activity
Up to 5 events with colored icons and timestamps. "View all" link.

---

## Milestone 8: Settings

### Goal

Build the settings page with appearance and account management tabs.

### What to Build

#### Tab Bar
Appearance (Palette icon) and Account (Shield icon). Active: indigo border + text.

#### Appearance Tab
Three theme cards: Light (Sun), Dark (Moon), System (Monitor). Active: indigo border-2 + tint.

#### Account Tab — Change Password
Three password fields with show/hide, validation errors, "Update Password" button.

#### Account Tab — Danger Zone
Red heading, warning text, "Delete Account" button (red border).

#### Delete Account Confirmation
Warning icon, permanent deletion warning, Cancel + Delete buttons.
