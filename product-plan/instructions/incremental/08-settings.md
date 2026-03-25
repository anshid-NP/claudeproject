# Milestone 8: Settings

## Goal

Build the settings page with appearance and account management tabs.

## What to Build

### Tab Bar
Horizontal tabs with border-bottom:
- **Appearance** (Palette icon)
- **Account** (Shield icon)

Active tab: indigo border-bottom-2 and indigo text. Inactive: transparent border, slate text.

### Appearance Tab
- Description: "Choose how ContentRadar looks to you."
- Three theme cards in a 3-column grid:
  - **Light:** Sun icon, "Light", "Always use light mode"
  - **Dark:** Moon icon, "Dark", "Always use dark mode"
  - **System:** Monitor icon, "System", "Follow your OS setting"
- Active card: indigo border-2, tinted background, indigo icon
- Inactive cards: slate border, no tint
- Clicking calls `onChangeTheme`

### Account Tab — Change Password
- "Change Password" heading
- Three password fields with show/hide toggle:
  - Current Password
  - New Password
  - Confirm New Password
- Validation errors below fields
- "Update Password" button (indigo, right-aligned)
- Loading state on button

### Account Tab — Danger Zone
- Separated by border-top with extra spacing
- "Danger Zone" heading (red text)
- Warning paragraph about permanent deletion
- "Delete Account" button (red border, red text)

### Delete Account Confirmation
- Red warning triangle icon
- "Delete Account" heading
- Warning: "This action is permanent and cannot be undone. All your data will be deleted."
- Cancel + Delete (red) buttons
- Backdrop click cancels

## Acceptance Criteria

See `sections/settings/tests.md` for the complete checklist.
