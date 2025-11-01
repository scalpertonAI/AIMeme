'use client'

import { useRef, useEffect, forwardRef, useImperativeHandle } from 'react'
import { MemeTemplate } from '@/lib/memeTemplates'

interface MemeCanvasProps {
  template: MemeTemplate
  texts: string[]
}

const MemeCanvas = forwardRef(({ template, texts }: MemeCanvasProps, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    drawMeme()
  }, [template, texts])

  const drawMeme = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const width = 600
    const height = 600
    canvas.width = width
    canvas.height = height

    // Clear canvas
    ctx.clearRect(0, 0, width, height)

    // Draw background
    ctx.fillStyle = template.backgroundColor || '#000000'
    ctx.fillRect(0, 0, width, height)

    // Add gradient overlay for Gen-Z vibes
    const gradient = ctx.createLinearGradient(0, 0, width, height)
    gradient.addColorStop(0, 'rgba(167, 139, 250, 0.2)')
    gradient.addColorStop(1, 'rgba(236, 72, 153, 0.2)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, width, height)

    // Set text properties
    ctx.fillStyle = template.textColor || '#FFFFFF'
    ctx.strokeStyle = '#000000'
    ctx.lineWidth = 3
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `bold ${template.fontSize || 32}px Impact, sans-serif`

    // Draw texts based on template positions
    const positions = Object.entries(template.positions)
    texts.forEach((text, index) => {
      if (index >= positions.length) return

      const [position, coords] = positions[index]
      const x = (coords.x / 100) * width + (coords.width / 100) * width / 2
      const y = (coords.y / 100) * height + (coords.height / 100) * height / 2

      // Wrap text if too long
      const maxWidth = (coords.width / 100) * width - 20
      const lines = wrapText(ctx, text, maxWidth)

      lines.forEach((line, lineIndex) => {
        const lineY = y + (lineIndex - (lines.length - 1) / 2) * (template.fontSize || 32) * 1.2

        // Draw text stroke
        ctx.strokeText(line, x, lineY)
        // Draw text fill
        ctx.fillText(line, x, lineY)
      })
    })
  }

  const wrapText = (ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] => {
    const words = text.split(' ')
    const lines: string[] = []
    let currentLine = words[0]

    for (let i = 1; i < words.length; i++) {
      const word = words[i]
      const width = ctx.measureText(currentLine + ' ' + word).width
      if (width < maxWidth) {
        currentLine += ' ' + word
      } else {
        lines.push(currentLine)
        currentLine = word
      }
    }
    lines.push(currentLine)
    return lines
  }

  useImperativeHandle(ref, () => ({
    exportMeme: () => {
      const canvas = canvasRef.current
      if (!canvas) return

      // Create download link
      const link = document.createElement('a')
      link.download = `meme-${Date.now()}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    },
  }))

  return (
    <div className="w-full aspect-square bg-black/20 rounded-lg overflow-hidden">
      <canvas
        ref={canvasRef}
        className="w-full h-full object-contain"
        style={{ imageRendering: 'crisp-edges' }}
      />
    </div>
  )
})

MemeCanvas.displayName = 'MemeCanvas'

export default MemeCanvas
