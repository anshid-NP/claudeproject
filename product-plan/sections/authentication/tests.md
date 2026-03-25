# Authentication — UI Behavior Tests

## Login View

- [ ] Login form displays email and password fields
- [ ] Email field shows placeholder "you@example.com"
- [ ] Password field has show/hide toggle button
- [ ] "Remember me" checkbox is present and toggleable
- [ ] "Forgot password?" link is visible below the form
- [ ] "Sign up" link is visible at the bottom
- [ ] Clicking "Sign In" calls `onLogin` with form data
- [ ] When `isLoading` is true, button shows spinner and "Signing in..."
- [ ] Button is disabled while loading
- [ ] Validation errors display below respective fields
- [ ] Clicking "Forgot password?" calls `onChangeView('forgot-password')`
- [ ] Clicking "Sign up" calls `onChangeView('signup')`

## Signup View

- [ ] Signup form displays name, email, password, and confirm password fields
- [ ] Terms and Conditions checkbox with hyperlink to `termsUrl`
- [ ] T&C link opens in new tab and does not trigger checkbox toggle
- [ ] Clicking "Create Account" calls `onSignup` with form data
- [ ] When `isLoading` is true, button shows spinner and "Creating account..."
- [ ] If `showTermsPopup` is true, TermsPopup modal is displayed
- [ ] TermsPopup shows warning message and "Got it" dismiss button
- [ ] Clicking TermsPopup backdrop or "Got it" calls `onDismissTermsPopup`
- [ ] Clicking "Log in" calls `onChangeView('login')`
- [ ] Validation errors display below respective fields

## Forgot Password — Step 1 (Email)

- [ ] Shows "Reset your password" heading
- [ ] "Back to login" link with arrow icon at the top
- [ ] Email input field
- [ ] "Send Verification Code" button calls `onRequestOtp` with email
- [ ] Loading state shows spinner and "Sending code..."

## Forgot Password — Step 2 (OTP)

- [ ] Shows "Enter verification code" heading
- [ ] Subtitle shows the email address the code was sent to
- [ ] 6 individual digit input boxes displayed in a row
- [ ] Each input accepts a single character and auto-focuses the next
- [ ] OTP inputs use monospace font (JetBrains Mono)
- [ ] "Verify Code" button calls `onVerifyOtp` with the 6-digit code
- [ ] Loading state shows spinner and "Verifying..."
- [ ] Validation error for invalid code displays below inputs

## Forgot Password — Step 3 (New Password)

- [ ] Shows "Set new password" heading
- [ ] New password and confirm new password fields
- [ ] "Reset Password" button calls `onResetPassword` with password data
- [ ] Loading state shows spinner and "Resetting password..."
- [ ] Validation errors display below respective fields

## Success Message

- [ ] When `successMessage` is set, a green banner shows at the top of the form area
- [ ] Success message uses emerald colors with border

## Branding Panel

- [ ] Left panel shows on md+ screens, hidden on mobile
- [ ] Displays ContentRadar logo (Radar icon in amber), brand name
- [ ] Shows tagline "Monitor every post. Miss nothing."
- [ ] Shows three platform pills: Instagram, TikTok, Twitter
- [ ] Uses indigo gradient background with decorative elements

## Responsive

- [ ] On mobile (< md), branding panel is hidden and form takes full width
- [ ] Form is centered with max-w-md constraint
