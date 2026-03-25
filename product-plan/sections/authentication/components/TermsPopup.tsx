import { AlertTriangle, X } from 'lucide-react'

interface TermsPopupProps {
  message: string
  onDismiss?: () => void
}

export function TermsPopup({ message, onDismiss }: TermsPopupProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onDismiss}
      />

      {/* Popup */}
      <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-6 max-w-sm w-full">
        <button
          onClick={onDismiss}
          className="absolute top-3 right-3 p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center mb-4">
            <AlertTriangle className="w-6 h-6 text-amber-500" />
          </div>

          <h3
            className="text-lg font-bold text-slate-900 dark:text-white mb-2"
            style={{ fontFamily: 'Manrope, sans-serif' }}
          >
            Terms Required
          </h3>

          <p
            className="text-sm text-slate-500 dark:text-slate-400 mb-6"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {message}
          </p>

          <button
            onClick={onDismiss}
            className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  )
}
