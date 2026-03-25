export interface User {
  id: string
  name: string
  email: string
  avatarUrl: string | null
  createdAt: string
}

export interface LoginFormData {
  email: string
  password: string
  rememberMe: boolean
}

export interface SignupFormData {
  name: string
  email: string
  password: string
  confirmPassword: string
  acceptedTerms: boolean
}

export interface ForgotPasswordFormData {
  email: string
  otpCode: string
  newPassword: string
  confirmNewPassword: string
}

export type ForgotPasswordStep = 'email' | 'otp' | 'new-password'

export interface ValidationErrors {
  [field: string]: string | undefined
}

export interface AuthenticationProps {
  /** Current view to display */
  view: 'login' | 'signup' | 'forgot-password'

  /** Login form state */
  loginForm: LoginFormData

  /** Signup form state */
  signupForm: SignupFormData

  /** Forgot password form state */
  forgotPasswordForm: ForgotPasswordFormData

  /** Current step in the forgot password flow */
  forgotPasswordStep: ForgotPasswordStep

  /** Field-level validation errors */
  errors: ValidationErrors

  /** Whether the form is currently submitting */
  isLoading: boolean

  /** Success message to display (e.g., after password reset) */
  successMessage?: string

  /** Whether to show the T&C popup when user tries to sign up without accepting */
  showTermsPopup: boolean

  /** URL for the Terms and Conditions page */
  termsUrl: string

  /** Called when user submits the login form */
  onLogin?: (data: LoginFormData) => void

  /** Called when user submits the signup form */
  onSignup?: (data: SignupFormData) => void

  /** Called when user dismisses the T&C popup */
  onDismissTermsPopup?: () => void

  /** Called when user submits their email for password reset */
  onRequestOtp?: (email: string) => void

  /** Called when user submits the OTP code */
  onVerifyOtp?: (code: string) => void

  /** Called when user submits a new password */
  onResetPassword?: (data: { newPassword: string; confirmNewPassword: string }) => void

  /** Called when user switches between login/signup/forgot-password views */
  onChangeView?: (view: 'login' | 'signup' | 'forgot-password') => void

  /** Called when a form field value changes */
  onFieldChange?: (form: string, field: string, value: string | boolean) => void
}
