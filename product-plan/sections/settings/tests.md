# Settings — UI Behavior Tests

## Tab Bar

- [ ] Two tabs: Appearance (palette icon), Account (shield icon)
- [ ] Active tab has indigo border-bottom and text color
- [ ] Inactive tab has transparent border, slate text
- [ ] Clicking a tab calls `onChangeTab`

## Appearance Tab

- [ ] Description text: "Choose how ContentRadar looks to you."
- [ ] Three theme option cards in a 3-column grid
- [ ] Light card: sun icon, "Light" label, "Always use light mode"
- [ ] Dark card: moon icon, "Dark" label, "Always use dark mode"
- [ ] System card: monitor icon, "System" label, "Follow your OS setting"
- [ ] Active theme card has indigo border-2, indigo background tint, indigo icon color
- [ ] Inactive cards have slate border, no tint
- [ ] Clicking a card calls `onChangeTheme`

## Account Tab — Change Password

- [ ] "Change Password" heading
- [ ] Three password fields: Current Password, New Password, Confirm New Password
- [ ] Each field has show/hide toggle (eye icon)
- [ ] Validation errors display below respective fields
- [ ] "Update Password" button (indigo, right-aligned)
- [ ] Button shows loading state when `isSaving` is true
- [ ] Clicking button calls `onChangePassword`

## Account Tab — Danger Zone

- [ ] Separated by border-top with extra padding
- [ ] "Danger Zone" heading in red
- [ ] Warning text about permanent deletion
- [ ] "Delete Account" button with red border
- [ ] Clicking opens confirmation dialog

## Delete Account Confirmation

- [ ] Red warning triangle icon
- [ ] "Delete Account" heading
- [ ] Warning: "This action is permanent and cannot be undone"
- [ ] Cancel and Delete buttons (Delete is red)
- [ ] Backdrop click calls `onCancelDeleteAccount`
- [ ] Cancel calls `onCancelDeleteAccount`
- [ ] Delete calls `onConfirmDeleteAccount`
