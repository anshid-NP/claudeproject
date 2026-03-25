# Authentication Section

## Overview

Secure authentication flows for ContentRadar including login, signup, and forgot password. Uses a split-screen layout with the form on one side and product branding on the other. Email and password based authentication with a 6-digit OTP code for password resets.

**Shell:** No (standalone full-screen layout)

## User Flows

### Login
- User enters email and password
- Optional "Remember me" checkbox
- Link to "Forgot password?" and "Sign up"
- On success, redirect to Dashboard

### Signup
- User enters name, email, password, and confirm password
- "I agree to the Terms and Conditions" checkbox with hyperlink
- Create Account button always enabled; if T&C not accepted, shows popup
- On success (with T&C accepted), redirect to Dashboard

### Forgot Password
- Step 1: Enter email, submit to request OTP
- Step 2: Enter 6-digit OTP code
- Step 3: Enter new password and confirmation
- On success, redirect to Login with success message

## Components

### AuthenticationScreen
Main component that renders login, signup, or forgot password based on `view` prop. Contains the split-screen layout with BrandingPanel and form area.

### BrandingPanel
Left-side branding panel with indigo gradient, logo, tagline, and platform pills. Hidden on mobile.

### FormInput
Reusable form input with label, validation error display, and password toggle (show/hide).

### TermsPopup
Modal popup warning that Terms and Conditions must be accepted before signup.

## Callback Props

| Callback | Trigger |
|----------|---------|
| onLogin | User submits login form |
| onSignup | User submits signup form |
| onDismissTermsPopup | User dismisses T&C popup |
| onRequestOtp | User submits email for password reset |
| onVerifyOtp | User submits 6-digit OTP code |
| onResetPassword | User submits new password |
| onChangeView | User clicks link to switch views |
| onFieldChange | Any form field value changes |
