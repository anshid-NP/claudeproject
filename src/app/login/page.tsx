'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2, ArrowLeft, Radar, Eye, EyeOff, AlertTriangle } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

type View = 'login' | 'signup' | 'forgot-password'
type ForgotPasswordStep = 'email' | 'otp' | 'new-password'

export default function LoginPage() {
  const router = useRouter()
  const supabase = createClient()

  const [view, setView] = useState<View>('login')
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [successMessage, setSuccessMessage] = useState('')

  // Login form
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)

  // Signup form
  const [signupName, setSignupName] = useState('')
  const [signupEmail, setSignupEmail] = useState('')
  const [signupPassword, setSignupPassword] = useState('')
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('')
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [showTermsPopup, setShowTermsPopup] = useState(false)

  // Forgot password
  const [forgotStep, setForgotStep] = useState<ForgotPasswordStep>('email')
  const [forgotEmail, setForgotEmail] = useState('')
  const [otpCode, setOtpCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmNewPassword, setConfirmNewPassword] = useState('')

  const clearErrors = () => setErrors({})

  const handleLogin = async () => {
    clearErrors()
    const newErrors: Record<string, string> = {}
    if (!loginEmail) newErrors.email = 'Email address is required.'
    if (!loginPassword) newErrors.password = 'Password is required.'
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return }

    setIsLoading(true)
    const { error } = await supabase.auth.signInWithPassword({
      email: loginEmail,
      password: loginPassword,
    })
    setIsLoading(false)

    if (error) {
      setErrors({ email: 'Incorrect email or password.' })
      return
    }
    router.push('/dashboard')
    router.refresh()
  }

  const handleSignup = async () => {
    if (!acceptedTerms) { setShowTermsPopup(true); return }
    clearErrors()
    const newErrors: Record<string, string> = {}
    if (!signupName) newErrors.name = 'Full name is required.'
    if (!signupEmail) newErrors.email = 'Email address is required.'
    if (!signupPassword) newErrors.password = 'Password is required.'
    else if (signupPassword.length < 8) newErrors.password = 'Password must be at least 8 characters.'
    if (signupPassword !== signupConfirmPassword) newErrors.confirmPassword = 'Passwords do not match.'
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return }

    setIsLoading(true)
    const { error } = await supabase.auth.signUp({
      email: signupEmail,
      password: signupPassword,
      options: {
        data: { full_name: signupName },
      },
    })
    setIsLoading(false)

    if (error) {
      setErrors({ email: error.message })
      return
    }
    router.push('/dashboard')
    router.refresh()
  }

  const handleRequestOtp = async () => {
    clearErrors()
    if (!forgotEmail) { setErrors({ email: 'Email address is required.' }); return }

    setIsLoading(true)
    const { error } = await supabase.auth.resetPasswordForEmail(forgotEmail, {
      redirectTo: `${window.location.origin}/login`,
    })
    setIsLoading(false)

    if (error) { setErrors({ email: error.message }); return }
    setForgotStep('otp')
  }

  const handleVerifyOtp = async () => {
    clearErrors()
    if (otpCode.length !== 6) { setErrors({ otpCode: 'Please enter the 6-digit code.' }); return }

    setIsLoading(true)
    const { error } = await supabase.auth.verifyOtp({
      email: forgotEmail,
      token: otpCode,
      type: 'recovery',
    })
    setIsLoading(false)

    if (error) { setErrors({ otpCode: 'Invalid code. Please check your email and try again.' }); return }
    setForgotStep('new-password')
  }

  const handleResetPassword = async () => {
    clearErrors()
    const newErrors: Record<string, string> = {}
    if (!newPassword) newErrors.newPassword = 'Password is required.'
    else if (newPassword.length < 8) newErrors.newPassword = 'Password must be at least 8 characters.'
    if (newPassword !== confirmNewPassword) newErrors.confirmNewPassword = 'Passwords do not match.'
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return }

    setIsLoading(true)
    const { error } = await supabase.auth.updateUser({ password: newPassword })
    setIsLoading(false)

    if (error) { setErrors({ newPassword: error.message }); return }
    setSuccessMessage('Your password has been reset successfully. You can now sign in.')
    setView('login')
    setForgotStep('email')
  }

  const changeView = (newView: View) => {
    setView(newView)
    clearErrors()
    setSuccessMessage('')
    if (newView === 'forgot-password') setForgotStep('email')
  }

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950">
      {/* Branding Panel */}
      <div className="hidden md:flex md:w-1/2 relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-indigo-800">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
          <div className="absolute top-20 right-20 w-32 h-32 rounded-full bg-amber-400/10 blur-2xl" />
          <div className="absolute bottom-32 left-16 w-24 h-24 rounded-full bg-indigo-400/15 blur-2xl" />
        </div>
        <div className="relative z-10 flex flex-col justify-center px-12 xl:px-20 w-full">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center">
              <Radar className="w-6 h-6 text-amber-400" />
            </div>
            <span className="text-2xl font-bold text-white tracking-tight font-heading">ContentRadar</span>
          </div>
          <h1 className="text-4xl xl:text-5xl font-extrabold text-white leading-tight mb-6 font-heading">
            Monitor every post.<br /><span className="text-indigo-300">Miss nothing.</span>
          </h1>
          <p className="text-lg text-indigo-200/80 max-w-md leading-relaxed">
            Track Instagram and TikTok accounts in one unified dashboard. Stay ahead of the conversation.
          </p>
          <div className="flex gap-3 mt-10">
            {['Instagram', 'TikTok'].map((platform) => (
              <span key={platform} className="px-4 py-1.5 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-indigo-200 backdrop-blur-sm">
                {platform}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Form Panel */}
      <div className="w-full md:w-1/2 flex items-center justify-center px-6 py-12 sm:px-12">
        <div className="w-full max-w-md">
          {/* Success message */}
          {successMessage && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 text-sm text-emerald-700 dark:text-emerald-300">
              {successMessage}
            </div>
          )}

          {/* Login View */}
          {view === 'login' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-heading">Welcome back</h2>
                <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">Sign in to your ContentRadar account</p>
              </div>
              <div className="space-y-4">
                <FormInput label="Email" type="email" value={loginEmail} placeholder="you@example.com" error={errors.email} onChange={setLoginEmail} />
                <FormInput label="Password" type="password" value={loginPassword} placeholder="Enter your password" error={errors.password} onChange={setLoginPassword} />
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-indigo-600 focus:ring-indigo-500/20" />
                  <span className="text-sm text-slate-600 dark:text-slate-400">Remember me</span>
                </label>
                <button onClick={() => changeView('forgot-password')} className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors">
                  Forgot password?
                </button>
              </div>
              <button onClick={handleLogin} disabled={isLoading} className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" />Signing in...</> : 'Sign In'}
              </button>
              <p className="text-center text-sm text-slate-500 dark:text-slate-400">
                Don&apos;t have an account?{' '}
                <button onClick={() => changeView('signup')} className="font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors">Sign up</button>
              </p>
            </div>
          )}

          {/* Signup View */}
          {view === 'signup' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-heading">Create your account</h2>
                <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">Start monitoring social media content today</p>
              </div>
              <div className="space-y-4">
                <FormInput label="Full Name" type="text" value={signupName} placeholder="Your full name" error={errors.name} onChange={setSignupName} />
                <FormInput label="Email" type="email" value={signupEmail} placeholder="you@example.com" error={errors.email} onChange={setSignupEmail} />
                <FormInput label="Password" type="password" value={signupPassword} placeholder="Create a password" error={errors.password} onChange={setSignupPassword} />
                <FormInput label="Confirm Password" type="password" value={signupConfirmPassword} placeholder="Confirm your password" error={errors.confirmPassword} onChange={setSignupConfirmPassword} />
              </div>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" checked={acceptedTerms} onChange={(e) => setAcceptedTerms(e.target.checked)} className="mt-0.5 w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-indigo-600 focus:ring-indigo-500/20" />
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  I agree to the{' '}
                  <a href="/terms-and-conditions" target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 underline underline-offset-2 transition-colors" onClick={(e) => e.stopPropagation()}>
                    Terms and Conditions
                  </a>
                </span>
              </label>
              <button onClick={handleSignup} disabled={isLoading} className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" />Creating account...</> : 'Create Account'}
              </button>
              <p className="text-center text-sm text-slate-500 dark:text-slate-400">
                Already have an account?{' '}
                <button onClick={() => changeView('login')} className="font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors">Log in</button>
              </p>
            </div>
          )}

          {/* Forgot Password View */}
          {view === 'forgot-password' && (
            <div className="space-y-6">
              <div>
                <button onClick={() => changeView('login')} className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 transition-colors mb-4">
                  <ArrowLeft className="w-4 h-4" />Back to login
                </button>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-heading">
                  {forgotStep === 'email' && 'Reset your password'}
                  {forgotStep === 'otp' && 'Enter verification code'}
                  {forgotStep === 'new-password' && 'Set new password'}
                </h2>
                <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                  {forgotStep === 'email' && "Enter your email and we'll send you a verification code."}
                  {forgotStep === 'otp' && `We've sent a 6-digit code to ${forgotEmail}`}
                  {forgotStep === 'new-password' && 'Choose a new password for your account.'}
                </p>
              </div>

              {forgotStep === 'email' && (
                <div className="space-y-4">
                  <FormInput label="Email" type="email" value={forgotEmail} placeholder="you@example.com" error={errors.email} onChange={setForgotEmail} />
                  <button onClick={handleRequestOtp} disabled={isLoading} className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                    {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" />Sending code...</> : 'Send Verification Code'}
                  </button>
                </div>
              )}

              {forgotStep === 'otp' && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Verification Code</label>
                    <div className="flex gap-2 justify-between">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <input
                          key={i}
                          type="text"
                          maxLength={1}
                          value={otpCode[i] || ''}
                          onChange={(e) => {
                            const newCode = otpCode.substring(0, i) + e.target.value + otpCode.substring(i + 1)
                            setOtpCode(newCode.substring(0, 6))
                            if (e.target.value && e.target.nextElementSibling) {
                              (e.target.nextElementSibling as HTMLInputElement).focus()
                            }
                          }}
                          className={`w-12 h-14 text-center text-lg font-bold rounded-xl border transition-colors bg-white dark:bg-slate-800/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-mono ${errors.otpCode ? 'border-red-400 dark:border-red-500' : 'border-slate-200 dark:border-slate-700'}`}
                        />
                      ))}
                    </div>
                    {errors.otpCode && <p className="text-xs text-red-500 dark:text-red-400">{errors.otpCode}</p>}
                  </div>
                  <button onClick={handleVerifyOtp} disabled={isLoading} className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                    {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" />Verifying...</> : 'Verify Code'}
                  </button>
                </div>
              )}

              {forgotStep === 'new-password' && (
                <div className="space-y-4">
                  <FormInput label="New Password" type="password" value={newPassword} placeholder="Enter new password" error={errors.newPassword} onChange={setNewPassword} />
                  <FormInput label="Confirm New Password" type="password" value={confirmNewPassword} placeholder="Confirm new password" error={errors.confirmNewPassword} onChange={setConfirmNewPassword} />
                  <button onClick={handleResetPassword} disabled={isLoading} className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                    {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" />Resetting password...</> : 'Reset Password'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Terms Popup */}
      {showTermsPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowTermsPopup(false)} />
          <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-6 max-w-sm w-full">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center mb-4">
                <AlertTriangle className="w-6 h-6 text-amber-500" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 font-heading">Terms Required</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Please accept the Terms and Conditions before creating your account.</p>
              <button onClick={() => setShowTermsPopup(false)} className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors">Got it</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function FormInput({ label, type, value, placeholder, error, onChange }: {
  label: string; type: string; value: string; placeholder?: string; error?: string; onChange: (value: string) => void
}) {
  const [showPassword, setShowPassword] = useState(false)
  const isPassword = type === 'password'
  const inputType = isPassword && showPassword ? 'text' : type

  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
      <div className="relative">
        <input
          type={inputType}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-colors bg-white dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 ${error ? 'border-red-400 dark:border-red-500' : 'border-slate-200 dark:border-slate-700'} ${isPassword ? 'pr-10' : ''}`}
        />
        {isPassword && (
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {error && <p className="text-xs text-red-500 dark:text-red-400">{error}</p>}
    </div>
  )
}
