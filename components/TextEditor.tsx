'use client'

import { MemeTemplate } from '@/lib/memeTemplates'
import { Type, Sparkles } from 'lucide-react'
import { useState } from 'react'

interface TextEditorProps {
  texts: string[]
  template: MemeTemplate
  onTextChange: (index: number, value: string) => void
}

const genZPhrases = [
  'no cap fr fr',
  'this slaps',
  'it hits different',
  'not me crying',
  'bestie wtf',
  'the way I screamed',
  'I am deceased',
  'living rent free',
  'main character energy',
  'its giving vibes',
]

export default function TextEditor({ texts, template, onTextChange }: TextEditorProps) {
  const [showSuggestions, setShowSuggestions] = useState(false)

  const handleSuggestionClick = (index: number) => {
    const randomPhrase = genZPhrases[Math.floor(Math.random() * genZPhrases.length)]
    onTextChange(index, randomPhrase)
  }

  const positionLabels = Object.keys(template.positions)

  return (
    <div className="glass-morphism p-6 rounded-2xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Type className="w-5 h-5 text-purple-400" />
          <h3 className="text-white font-semibold">Edit Text</h3>
        </div>
        <button
          onClick={() => setShowSuggestions(!showSuggestions)}
          className="text-xs bg-purple-500/30 hover:bg-purple-500/50 px-3 py-1 rounded-full text-white transition-colors"
        >
          <Sparkles className="w-3 h-3 inline mr-1" />
          Vibes
        </button>
      </div>

      <div className="space-y-3">
        {texts.map((text, index) => (
          <div key={index} className="space-y-2">
            <label className="text-white/70 text-sm font-medium capitalize">
              {positionLabels[index] || `Text ${index + 1}`}
            </label>
            <div className="relative">
              <textarea
                value={text}
                onChange={(e) => onTextChange(index, e.target.value)}
                rows={2}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                placeholder={`Enter ${positionLabels[index]} text...`}
              />
              <button
                onClick={() => handleSuggestionClick(index)}
                className="absolute right-2 top-2 text-xs bg-pink-500/30 hover:bg-pink-500/50 px-2 py-1 rounded text-white transition-colors"
                title="Get random Gen-Z phrase"
              >
                ✨
              </button>
            </div>
          </div>
        ))}
      </div>

      {showSuggestions && (
        <div className="mt-4 p-4 bg-white/5 rounded-lg border border-white/10">
          <div className="text-white/70 text-xs font-semibold mb-2">Gen-Z Phrases:</div>
          <div className="flex flex-wrap gap-2">
            {genZPhrases.map((phrase, idx) => (
              <button
                key={idx}
                onClick={() => onTextChange(0, phrase)}
                className="text-xs bg-purple-500/20 hover:bg-purple-500/40 px-3 py-1 rounded-full text-white transition-colors"
              >
                {phrase}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
        <div className="text-blue-300 text-xs">
          💡 Tip: Keep it short and punchy for maximum impact!
        </div>
      </div>
    </div>
  )
}
