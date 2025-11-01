'use client'

import { Download, Share2, Copy, CheckCircle } from 'lucide-react'
import { useState } from 'react'

interface ExportPanelProps {
  onExport: () => void
}

export default function ExportPanel({ onExport }: ExportPanelProps) {
  const [exported, setExported] = useState(false)

  const handleExport = () => {
    onExport()
    setExported(true)
    setTimeout(() => setExported(false), 2000)
  }

  return (
    <div className="glass-morphism p-6 rounded-2xl space-y-4">
      <h3 className="text-white font-semibold">Export & Share</h3>

      <button
        onClick={handleExport}
        className="w-full py-3 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-semibold rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
      >
        {exported ? (
          <>
            <CheckCircle className="w-5 h-5" />
            Downloaded!
          </>
        ) : (
          <>
            <Download className="w-5 h-5" />
            Download PNG
          </>
        )}
      </button>

      <div className="space-y-2">
        <div className="text-white/70 text-sm font-medium">Coming Soon:</div>
        <div className="grid grid-cols-2 gap-2">
          <button
            disabled
            className="py-2 px-4 bg-white/5 border border-white/10 rounded-lg text-white/50 text-sm flex items-center justify-center gap-2 cursor-not-allowed"
          >
            <Share2 className="w-4 h-4" />
            Post to Twitter
          </button>
          <button
            disabled
            className="py-2 px-4 bg-white/5 border border-white/10 rounded-lg text-white/50 text-sm flex items-center justify-center gap-2 cursor-not-allowed"
          >
            <Copy className="w-4 h-4" />
            Copy Link
          </button>
        </div>
      </div>

      <div className="p-4 bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30 rounded-lg space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-2xl">💰</span>
          <div className="text-white font-semibold">Meme Packs</div>
        </div>
        <div className="text-white/70 text-sm">
          Premium templates and auto-posting coming soon!
        </div>
        <button
          disabled
          className="w-full py-2 bg-gradient-to-r from-pink-500/50 to-purple-500/50 border border-pink-500/50 rounded text-white/70 text-sm font-semibold cursor-not-allowed"
        >
          Get Early Access
        </button>
      </div>

      <div className="text-white/50 text-xs text-center">
        Built for creators, by creators 🚀
      </div>
    </div>
  )
}
