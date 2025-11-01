'use client'

import { useState } from 'react'
import MemeStudio from '@/components/MemeStudio'
import { Sparkles, Zap, TrendingUp } from 'lucide-react'

export default function Home() {
  const [showStudio, setShowStudio] = useState(false)

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900">
      {!showStudio ? (
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
          <div className="text-center space-y-8 max-w-4xl">
            <div className="space-y-4">
              <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 animate-pulse">
                AI Meme Studio
              </h1>
              <p className="text-xl md:text-2xl text-white/80 font-semibold">
                no cap, this slaps fr fr
              </p>
            </div>

            <div className="flex flex-wrap gap-4 justify-center items-center text-white/90">
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-lg">
                <Sparkles className="w-5 h-5 text-yellow-400" />
                <span>AI-Powered</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-lg">
                <Zap className="w-5 h-5 text-blue-400" />
                <span>Instant Export</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-lg">
                <TrendingUp className="w-5 h-5 text-green-400" />
                <span>Viral Ready</span>
              </div>
            </div>

            <button
              onClick={() => setShowStudio(true)}
              className="group relative px-8 py-4 text-xl font-bold text-white rounded-full overflow-hidden transform transition-all hover:scale-105 active:scale-95"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 animate-pulse"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="relative flex items-center gap-2">
                <Sparkles className="w-6 h-6" />
                Start Creating
              </span>
            </button>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
              <div className="glass-morphism p-6 rounded-2xl text-white space-y-2">
                <div className="text-4xl font-bold text-pink-400">∞</div>
                <div className="font-semibold">Unlimited Templates</div>
                <div className="text-sm text-white/70">All the trending formats</div>
              </div>
              <div className="glass-morphism p-6 rounded-2xl text-white space-y-2">
                <div className="text-4xl font-bold text-purple-400">⚡</div>
                <div className="font-semibold">Auto Captions</div>
                <div className="text-sm text-white/70">AI writes for you</div>
              </div>
              <div className="glass-morphism p-6 rounded-2xl text-white space-y-2">
                <div className="text-4xl font-bold text-blue-400">💰</div>
                <div className="font-semibold">Meme Packs</div>
                <div className="text-sm text-white/70">Coming soon</div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <MemeStudio onBack={() => setShowStudio(false)} />
      )}
    </main>
  )
}
