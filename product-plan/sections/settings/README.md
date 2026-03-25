# Settings Section

## Overview

The Settings page allows users to manage their appearance preferences and account security. Organized with horizontal tabs: Appearance and Account.

**Shell:** Yes

## User Flows

- Switch between Appearance and Account tabs
- Appearance: select theme (Light, Dark, System) via selectable cards
- Account: change password (current, new, confirm), save
- Account: delete account with confirmation dialog

## Components

### SettingsScreen
Main screen with tab bar and tab-specific content. Contains AppearanceTab and AccountTab as internal sub-components.

## Callback Props

| Callback | Trigger |
|----------|---------|
| onChangeTab | Switch between tabs |
| onChangeTheme | Select a theme option |
| onUpdatePasswordField | Password form field changes |
| onChangePassword | Submit password change |
| onRequestDeleteAccount | Click "Delete Account" button |
| onConfirmDeleteAccount | Confirm deletion in dialog |
| onCancelDeleteAccount | Cancel deletion dialog |
