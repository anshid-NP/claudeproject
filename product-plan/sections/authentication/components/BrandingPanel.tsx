import { Radar } from 'lucide-react'

export function BrandingPanel() {
  return (
    <div className="hidden md:flex md:w-1/2 relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-indigo-800">
      {/* Decorative background elements */}
      <div className="absolute inset-0">
        {/* Radial glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-3xl" />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Floating orbs */}
        <div className="absolute top-20 right-20 w-32 h-32 rounded-full bg-amber-400/10 blur-2xl" />
        <div className="absolute bottom-32 left-16 w-24 h-24 rounded-full bg-indigo-400/15 blur-2xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center px-12 xl:px-20 w-full">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-12">
          <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center">
            <Radar className="w-6 h-6 text-amber-400" />
          </div>
          <span
            className="text-2xl font-bold text-white tracking-tight"
            style={{ fontFamily: 'Manrope, sans-serif' }}
          >
            ContentRadar
          </span>
        </div>

        {/* Tagline */}
        <h1
          className="text-4xl xl:text-5xl font-extrabold text-white leading-tight mb-6"
          style={{ fontFamily: 'Manrope, sans-serif' }}
        >
          Monitor every post.
          <br />
          <span className="text-indigo-300">Miss nothing.</span>
        </h1>

        <p
          className="text-lg text-indigo-200/80 max-w-md leading-relaxed"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          Track Instagram, TikTok, and Twitter accounts in one unified dashboard. Stay ahead of the conversation.
        </p>

        {/* Social platform pills */}
        <div className="flex gap-3 mt-10">
          {['Instagram', 'TikTok', 'Twitter'].map((platform) => (
            <span
              key={platform}
              className="px-4 py-1.5 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-indigo-200 backdrop-blur-sm"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {platform}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
