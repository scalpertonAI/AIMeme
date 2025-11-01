'use client'

import { useState, useRef, useEffect } from 'react'
import MemeCanvas from './MemeCanvas'
import TemplateSelector from './TemplateSelector'
import TextEditor from './TextEditor'
import ExportPanel from './ExportPanel'
import { generateMemeContent, MemeGenerationResult } from '@/lib/aiMemeGenerator'
import { MemeTemplate, memeTemplates } from '@/lib/memeTemplates'
import { ArrowLeft, Sparkles, Wand2 } from 'lucide-react'

interface MemeStudioProps {
  onBack: () => void
}

export default function MemeStudio({ onBack }: MemeStudioProps) {
  const [prompt, setPrompt] = useState('')
  const [tweet, setTweet] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [currentMeme, setCurrentMeme] = useState<MemeGenerationResult | null>(null)
  const [selectedTemplate, setSelectedTemplate] = useState<MemeTemplate>(memeTemplates[0])
  const [memeTexts, setMemeTexts] = useState<string[]>([])
  const canvasRef = useRef<any>(null)

  useEffect(() => {
    if (selectedTemplate) {
      setMemeTexts(selectedTemplate.defaultTexts)
    }
  }, [selectedTemplate])

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)
    try {
      const result = await generateMemeContent({
        prompt,
        tweet: tweet || undefined,
      })

      setCurrentMeme(result)
      setSelectedTemplate(result.template)
      setMemeTexts(result.texts)
    } catch (error) {
      console.error('Error generating meme:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleTemplateChange = (template: MemeTemplate) => {
    setSelectedTemplate(template)
    setMemeTexts(template.defaultTexts)
  }

  const handleTextChange = (index: number, value: string) => {
    const newTexts = [...memeTexts]
    newTexts[index] = value
    setMemeTexts(newTexts)
  }

  const handleExport = () => {
    if (canvasRef.current) {
      canvasRef.current.exportMeme()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
          <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
            Meme Studio
          </h1>
          <div className="w-20"></div>
        </div>

        {/* AI Prompt Input */}
        <div className="glass-morphism p-6 rounded-2xl mb-6 space-y-4">
          <div className="flex items-center gap-2 text-white font-semibold">
            <Sparkles className="w-5 h-5 text-yellow-400" />
            <span>AI Meme Generator</span>
          </div>

          <div className="space-y-3">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
              placeholder="Make a meme about startup burnout using my tweet"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <input
              type="text"
              value={tweet}
              onChange={(e) => setTweet(e.target.value)}
              placeholder="Paste your tweet here (optional)"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="w-full py-3 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 className="w-5 h-5" />
                  Generate Meme
                </>
              )}
            </button>
          </div>
        </div>

        {/* Main Studio Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Template Selection */}
          <div className="lg:col-span-1">
            <TemplateSelector
              templates={memeTemplates}
              selectedTemplate={selectedTemplate}
              onSelectTemplate={handleTemplateChange}
            />
          </div>

          {/* Center: Canvas */}
          <div className="lg:col-span-1">
            <div className="glass-morphism p-6 rounded-2xl">
              <h3 className="text-white font-semibold mb-4">Preview</h3>
              <MemeCanvas
                ref={canvasRef}
                template={selectedTemplate}
                texts={memeTexts}
              />
            </div>
          </div>

          {/* Right: Text Editor & Export */}
          <div className="lg:col-span-1 space-y-6">
            <TextEditor
              texts={memeTexts}
              template={selectedTemplate}
              onTextChange={handleTextChange}
            />
            <ExportPanel onExport={handleExport} />
          </div>
        </div>
      </div>
    </div>
  )
}
