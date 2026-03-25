# Application Shell

## Overview

ContentRadar uses a sidebar navigation layout with a collapsible design. The sidebar shows the logo, main navigation items, and a user menu at the bottom. It supports both full (expanded) and minimal (icon-only) modes.

## Navigation Structure

| Label | Icon Key | Route | Description |
|-------|----------|-------|-------------|
| Dashboard | dashboard | /dashboard | Home/overview (default landing page) |
| Tracked Accounts | tracked-accounts | /tracked-accounts | Manage monitored accounts |
| Content | content | /content | Unified content feed |
| Watchlist | watchlist | /watchlist | Saved content groups |
| Profile | profile | /profile | User profile page |
| Settings | settings | /settings | App preferences |

## Components

### AppShell
The root layout wrapper. Manages sidebar state (collapsed/expanded/mobile overlay) and renders the sidebar alongside the main content area.

**Props:**
| Prop | Type | Description |
|------|------|-------------|
| children | ReactNode | Main content area |
| navigationItems | NavigationItem[] | Nav items with label, href, icon, isActive |
| user | { name, avatarUrl? } | Current user for the user menu |
| defaultCollapsed | boolean | Initial sidebar state |
| onNavigate | (href: string) => void | Called when a nav item is clicked |
| onLogout | () => void | Called when logout is clicked |

### MainNav
Renders the logo, navigation item list, and collapse toggle button.

**Props:**
| Prop | Type | Description |
|------|------|-------------|
| items | NavigationItem[] | Navigation items |
| collapsed | boolean | Whether sidebar is in icon-only mode |
| onNavigate | (href: string) => void | Navigation callback |
| onToggleCollapse | () => void | Toggle sidebar mode |
| onCloseMobile | () => void | Close mobile overlay |

### UserMenu
Renders the user avatar and name at the bottom of the sidebar with a logout dropdown.

**Props:**
| Prop | Type | Description |
|------|------|-------------|
| user | { name, avatarUrl? } | Current user |
| collapsed | boolean | Whether sidebar is collapsed |
| onLogout | () => void | Logout callback |

### MobileMenuButton
A hamburger button fixed to the top-left corner on mobile viewports.

## Responsive Behavior

- **Desktop (lg+):** Full sidebar with labels (or minimal if user preference)
- **Tablet (md):** Minimal sidebar (icon-only) automatically
- **Mobile (< md):** Sidebar hidden, hamburger button opens overlay sidebar

## Design Notes

- Logo: Indigo rounded-lg square with "CR" text
- Active nav item: indigo-50/indigo-950 background, indigo text
- Hover: slate-100/slate-800 background
- Collapse toggle: hidden on mobile, shows at bottom on desktop
- User menu dropdown appears above the user avatar row
- Icons: Lucide React (LayoutDashboard, Users, Library, Bookmark, User, Settings)
