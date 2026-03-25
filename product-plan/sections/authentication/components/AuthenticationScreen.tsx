import { Loader2, ArrowLeft } from 'lucide-react'
import type { AuthenticationProps } from '../types'
import { BrandingPanel } from './BrandingPanel'
import { FormInput } from './FormInput'
import { TermsPopup } from './TermsPopup'

export function AuthenticationScreen({
  view,
  loginForm,
  signupForm,
  forgotPasswordForm,
  forgotPasswordStep,
  errors,
  isLoading,
  successMessage,
  showTermsPopup,
  termsUrl,
  onLogin,
  onSignup,
  onDismissTermsPopup,
  onRequestOtp,
  onVerifyOtp,
  onResetPassword,
  onChangeView,
  onFieldChange,
}: AuthenticationProps) {
  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950">
      {/* Branding Panel (left side) */}
      <BrandingPanel />

      {/* Form Panel (right side) */}
      <div className="w-full md:w-1/2 flex items-center justify-center px-6 py-12 sm:px-12">
        <div className="w-full max-w-md">
          {/* Success message */}
          {successMessage && (
            <div
              className="mb-6 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 text-sm text-emerald-700 dark:text-emerald-300"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {successMessage}
            </div>
          )}

          {/* Login View */}
          {view === 'login' && (
            <div className="space-y-6">
              <div>
                <h2
                  className="text-2xl font-bold text-slate-900 dark:text-white"
                  style={{ fontFamily: 'Manrope, sans-serif' }}
                >
                  Welcome back
                </h2>
                <p
                  className="mt-1.5 text-sm text-slate-500 dark:text-slate-400"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Sign in to your ContentRadar account
                </p>
              </div>

              <div className="space-y-4">
                <FormInput
                  label="Email"
                  type="email"
                  value={loginForm.email}
                  placeholder="you@example.com"
                  error={errors.email}
                  onChange={(v) => onFieldChange?.('login', 'email', v)}
                />
                <FormInput
                  label="Password"
                  type="password"
                  value={loginForm.password}
                  placeholder="Enter your password"
                  error={errors.password}
                  onChange={(v) => onFieldChange?.('login', 'password', v)}
                />
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={loginForm.rememberMe}
                    onChange={(e) =>
                      onFieldChange?.('login', 'rememberMe', e.target.checked)
                    }
                    className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-indigo-600 focus:ring-indigo-500/20"
                  />
                  <span
                    className="text-sm text-slate-600 dark:text-slate-400"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Remember me
                  </span>
                </label>
                <button
                  onClick={() => onChangeView?.('forgot-password')}
                  className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Forgot password?
                </button>
              </div>

              <button
                onClick={() => onLogin?.(loginForm)}
                disabled={isLoading}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </button>

              <p
                className="text-center text-sm text-slate-500 dark:text-slate-400"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Don&apos;t have an account?{' '}
                <button
                  onClick={() => onChangeView?.('signup')}
                  className="font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                >
                  Sign up
                </button>
              </p>
            </div>
          )}

          {/* Signup View */}
          {view === 'signup' && (
            <div className="space-y-6">
              <div>
                <h2
                  className="text-2xl font-bold text-slate-900 dark:text-white"
                  style={{ fontFamily: 'Manrope, sans-serif' }}
                >
                  Create your account
                </h2>
                <p
                  className="mt-1.5 text-sm text-slate-500 dark:text-slate-400"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Start monitoring social media content today
                </p>
              </div>

              <div className="space-y-4">
                <FormInput
                  label="Full Name"
                  type="text"
                  value={signupForm.name}
                  placeholder="Your full name"
                  error={errors.name}
                  onChange={(v) => onFieldChange?.('signup', 'name', v)}
                />
                <FormInput
                  label="Email"
                  type="email"
                  value={signupForm.email}
                  placeholder="you@example.com"
                  error={errors.email}
                  onChange={(v) => onFieldChange?.('signup', 'email', v)}
                />
                <FormInput
                  label="Password"
                  type="password"
                  value={signupForm.password}
                  placeholder="Create a password"
                  error={errors.password}
                  onChange={(v) => onFieldChange?.('signup', 'password', v)}
                />
                <FormInput
                  label="Confirm Password"
                  type="password"
                  value={signupForm.confirmPassword}
                  placeholder="Confirm your password"
                  error={errors.confirmPassword}
                  onChange={(v) =>
                    onFieldChange?.('signup', 'confirmPassword', v)
                  }
                />
              </div>

              {/* Terms and Conditions */}
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={signupForm.acceptedTerms}
                  onChange={(e) =>
                    onFieldChange?.('signup', 'acceptedTerms', e.target.checked)
                  }
                  className="mt-0.5 w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-indigo-600 focus:ring-indigo-500/20"
                />
                <span
                  className="text-sm text-slate-600 dark:text-slate-400"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  I agree to the{' '}
                  <a
                    href={termsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 underline underline-offset-2 transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Terms and Conditions
                  </a>
                </span>
              </label>

              <button
                onClick={() => onSignup?.(signupForm)}
                disabled={isLoading}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  'Create Account'
                )}
              </button>

              <p
                className="text-center text-sm text-slate-500 dark:text-slate-400"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Already have an account?{' '}
                <button
                  onClick={() => onChangeView?.('login')}
                  className="font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                >
                  Log in
                </button>
              </p>
            </div>
          )}

          {/* Forgot Password View */}
          {view === 'forgot-password' && (
            <div className="space-y-6">
              <div>
                <button
                  onClick={() => onChangeView?.('login')}
                  className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 transition-colors mb-4"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to login
                </button>

                <h2
                  className="text-2xl font-bold text-slate-900 dark:text-white"
                  style={{ fontFamily: 'Manrope, sans-serif' }}
                >
                  {forgotPasswordStep === 'email' && 'Reset your password'}
                  {forgotPasswordStep === 'otp' && 'Enter verification code'}
                  {forgotPasswordStep === 'new-password' && 'Set new password'}
                </h2>
                <p
                  className="mt-1.5 text-sm text-slate-500 dark:text-slate-400"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {forgotPasswordStep === 'email' &&
                    "Enter your email and we'll send you a verification code."}
                  {forgotPasswordStep === 'otp' &&
                    `We've sent a 6-digit code to ${forgotPasswordForm.email}`}
                  {forgotPasswordStep === 'new-password' &&
                    'Choose a new password for your account.'}
                </p>
              </div>

              {/* Step 1: Email */}
              {forgotPasswordStep === 'email' && (
                <div className="space-y-4">
                  <FormInput
                    label="Email"
                    type="email"
                    value={forgotPasswordForm.email}
                    placeholder="you@example.com"
                    error={errors.email}
                    onChange={(v) =>
                      onFieldChange?.('forgotPassword', 'email', v)
                    }
                  />
                  <button
                    onClick={() =>
                      onRequestOtp?.(forgotPasswordForm.email)
                    }
                    disabled={isLoading}
                    className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending code...
                      </>
                    ) : (
                      'Send Verification Code'
                    )}
                  </button>
                </div>
              )}

              {/* Step 2: OTP */}
              {forgotPasswordStep === 'otp' && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      Verification Code
                    </label>
                    <div className="flex gap-2 justify-between">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <input
                          key={i}
                          type="text"
                          maxLength={1}
                          value={forgotPasswordForm.otpCode[i] || ''}
                          onChange={(e) => {
                            const newCode =
                              forgotPasswordForm.otpCode.substring(0, i) +
                              e.target.value +
                              forgotPasswordForm.otpCode.substring(i + 1)
                            onFieldChange?.(
                              'forgotPassword',
                              'otpCode',
                              newCode.substring(0, 6)
                            )
                            // Auto-focus next input
                            if (e.target.value && e.target.nextElementSibling) {
                              ;(
                                e.target.nextElementSibling as HTMLInputElement
                              ).focus()
                            }
                          }}
                          className={`
                            w-12 h-14 text-center text-lg font-bold rounded-xl border transition-colors
                            bg-white dark:bg-slate-800/50
                            text-slate-900 dark:text-white
                            focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500
                            ${
                              errors.otpCode
                                ? 'border-red-400 dark:border-red-500'
                                : 'border-slate-200 dark:border-slate-700'
                            }
                          `}
                          style={{ fontFamily: 'JetBrains Mono, monospace' }}
                        />
                      ))}
                    </div>
                    {errors.otpCode && (
                      <p
                        className="text-xs text-red-500 dark:text-red-400"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        {errors.otpCode}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() =>
                      onVerifyOtp?.(forgotPasswordForm.otpCode)
                    }
                    disabled={isLoading}
                    className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      'Verify Code'
                    )}
                  </button>
                </div>
              )}

              {/* Step 3: New Password */}
              {forgotPasswordStep === 'new-password' && (
                <div className="space-y-4">
                  <FormInput
                    label="New Password"
                    type="password"
                    value={forgotPasswordForm.newPassword}
                    placeholder="Enter new password"
                    error={errors.newPassword}
                    onChange={(v) =>
                      onFieldChange?.('forgotPassword', 'newPassword', v)
                    }
                  />
                  <FormInput
                    label="Confirm New Password"
                    type="password"
                    value={forgotPasswordForm.confirmNewPassword}
                    placeholder="Confirm new password"
                    error={errors.confirmNewPassword}
                    onChange={(v) =>
                      onFieldChange?.(
                        'forgotPassword',
                        'confirmNewPassword',
                        v
                      )
                    }
                  />
                  <button
                    onClick={() =>
                      onResetPassword?.({
                        newPassword: forgotPasswordForm.newPassword,
                        confirmNewPassword:
                          forgotPasswordForm.confirmNewPassword,
                      })
                    }
                    disabled={isLoading}
                    className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Resetting password...
                      </>
                    ) : (
                      'Reset Password'
                    )}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Terms & Conditions Popup */}
      {showTermsPopup && (
        <TermsPopup
          message="Please accept the Terms and Conditions before creating your account."
          onDismiss={onDismissTermsPopup}
        />
      )}
    </div>
  )
}
