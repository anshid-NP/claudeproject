# Milestone 2: Authentication

## Goal

Build the login, signup, and forgot password flows. Authentication screens do NOT use the shell — they are standalone full-screen layouts.

## What to Build

### Split-Screen Layout
- Left side: BrandingPanel (indigo gradient, logo, tagline, platform pills). Hidden on mobile.
- Right side: Form area, centered with max-w-md.

### Login View
- Email input (placeholder: "you@example.com")
- Password input with show/hide toggle
- "Remember me" checkbox
- "Forgot password?" link
- "Sign In" button (indigo, full-width)
- Loading state: spinner + "Signing in..."
- "Don't have an account? Sign up" link
- Field-level validation error messages

### Signup View
- Full Name, Email, Password, Confirm Password inputs
- Terms and Conditions checkbox with hyperlink (opens in new tab)
- "Create Account" button — always enabled visually
- If T&C not accepted, clicking Create Account shows a TermsPopup modal
- TermsPopup: amber warning icon, message, "Got it" dismiss button
- Loading state: spinner + "Creating account..."
- "Already have an account? Log in" link

### Forgot Password Flow
- **Step 1 (email):** Email input + "Send Verification Code" button
- **Step 2 (otp):** 6 individual digit inputs (monospace font), auto-focus next on input. "Verify Code" button.
- **Step 3 (new-password):** New Password + Confirm fields. "Reset Password" button.
- "Back to login" link with arrow icon at top
- Each step has its own heading and description

### Success Message
- Green emerald banner at the top of the form area (shown after password reset)

## State Management

All form state is passed via props. The parent component manages:
- `view`: 'login' | 'signup' | 'forgot-password'
- `loginForm`, `signupForm`, `forgotPasswordForm`: form data objects
- `forgotPasswordStep`: 'email' | 'otp' | 'new-password'
- `errors`: field-level validation errors
- `isLoading`: submission loading state
- `showTermsPopup`: boolean for T&C popup

## Design Specs

- BrandingPanel: indigo-950 to indigo-800 gradient, radial glow, grid pattern, floating orbs
- Logo: Radar icon (amber) in white/10 backdrop square
- Form inputs: rounded-xl, indigo focus ring
- Primary button: indigo-600, hover indigo-700
- Error text: red-500 (xs size)
- OTP inputs: 48x56px, JetBrains Mono font

## Acceptance Criteria

See `sections/authentication/tests.md` for the complete checklist.
