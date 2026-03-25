# Milestone 1: Application Shell

## Goal

Build the persistent sidebar navigation layout that wraps all sections (except Authentication).

## What to Build

### AppShell Component
A layout wrapper with a fixed sidebar and a main content area.

**Behavior:**
- Sidebar is 240px wide when expanded, 64px when collapsed
- User can toggle between expanded and collapsed via a button at the bottom
- On tablet (md to lg), sidebar auto-collapses to icon-only mode
- On mobile (< md), sidebar is hidden; a hamburger button opens it as an overlay
- Mobile overlay has a dark backdrop that closes sidebar on click

### MainNav Component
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

### UserMenu Component
At the bottom of the sidebar: user avatar (or initials fallback), name, and a dropdown with "Log out" button.

- In collapsed mode, shows avatar only
- Dropdown appears above the user row
- In collapsed mode, dropdown appears to the right of the sidebar

### MobileMenuButton
A hamburger button fixed to the top-left corner, visible only on mobile (< md).

## Design Specs

- Sidebar background: slate-50 (light), slate-900 (dark)
- Sidebar border: slate-200 (light), slate-800 (dark)
- Font: Manrope for nav labels, Inter for user name and collapse text
- Icons: Lucide React
- Transitions: 200ms ease-in-out for sidebar width and content margin

## Files to Create

- Shell components (see `shell/components/` for reference)
- Layout wrapper that integrates with your routing solution

## Acceptance Criteria

- [ ] Sidebar renders with all 6 navigation items
- [ ] Clicking a nav item navigates to the correct route
- [ ] Active route is highlighted
- [ ] Collapse toggle switches between expanded and icon-only
- [ ] Auto-collapse works on tablet viewport
- [ ] Mobile hamburger opens overlay sidebar
- [ ] User menu shows name and avatar
- [ ] Logout dropdown works
- [ ] Light and dark mode supported
