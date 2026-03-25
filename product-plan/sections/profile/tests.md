# Profile — UI Behavior Tests

## Layout

- [ ] Two-column layout: left (280px) for profile info, right for accounts and activity
- [ ] On mobile, columns stack vertically

## Profile Card (Left Column)

- [ ] Large avatar (96px) with ring
- [ ] Full name displayed (Manrope bold)
- [ ] Bio text below name (if present)
- [ ] Email with mail icon
- [ ] Location with map pin icon (if present)
- [ ] "Member since [Month Year]" with calendar icon
- [ ] "Edit Profile" button at bottom

## Edit Mode

- [ ] Clicking "Edit Profile" enters edit mode
- [ ] Avatar shows camera overlay; clicking calls `onUploadAvatar`
- [ ] Name becomes editable input with indigo underline
- [ ] Bio becomes textarea
- [ ] Email becomes editable input
- [ ] Location becomes editable input with placeholder "Add location"
- [ ] Member since remains read-only
- [ ] Cancel and Save buttons replace Edit Profile button
- [ ] Save button shows loading state when `isSaving` is true
- [ ] Validation errors display below relevant fields
- [ ] Clicking Cancel calls `onCancelEdit` and exits edit mode
- [ ] Clicking Save calls `onSaveProfile`

## Tracked Accounts (Right Column)

- [ ] "Tracked Accounts" heading with "View all" link
- [ ] Compact list of up to 5 accounts
- [ ] Each row: avatar (36px), display name, @username, platform icon
- [ ] Platform icons: Instagram (purple/pink gradient), TikTok (dark/white), Twitter (sky)
- [ ] Hover state on each row
- [ ] "View all" calls `onViewAllAccounts`

## Recent Activity (Right Column)

- [ ] "Recent Activity" heading with "View all" link
- [ ] Up to 5 timestamped events
- [ ] Each event: colored icon, message text, relative timestamp
- [ ] Event type icons: new_post (indigo), account_added (emerald), account_paused (amber), account_resumed (sky)
- [ ] "View all" calls `onNavigateToDashboard`
