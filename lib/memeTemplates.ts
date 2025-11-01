export interface MemeTemplate {
  id: string
  name: string
  style: 'top-bottom' | 'drake' | 'distracted' | 'expanding-brain' | 'custom'
  previewImage?: string
  defaultTexts: string[]
  positions: {
    top?: { x: number; y: number; width: number; height: number }
    bottom?: { x: number; y: number; width: number; height: number }
    middle?: { x: number; y: number; width: number; height: number }
    left?: { x: number; y: number; width: number; height: number }
    right?: { x: number; y: number; width: number; height: number }
  }
  backgroundColor?: string
  textColor?: string
  fontSize?: number
}

export const memeTemplates: MemeTemplate[] = [
  {
    id: 'classic-top-bottom',
    name: 'Classic Meme',
    style: 'top-bottom',
    defaultTexts: ['When you finally deploy', 'And it works in production'],
    positions: {
      top: { x: 0, y: 20, width: 100, height: 20 },
      bottom: { x: 0, y: 60, width: 100, height: 20 },
    },
    backgroundColor: '#000000',
    textColor: '#FFFFFF',
    fontSize: 32,
  },
  {
    id: 'drake-style',
    name: 'Drake Format',
    style: 'drake',
    defaultTexts: ['Using jQuery in 2024', 'Using React hooks'],
    positions: {
      top: { x: 50, y: 25, width: 45, height: 20 },
      bottom: { x: 50, y: 55, width: 45, height: 20 },
    },
    backgroundColor: '#FFD700',
    textColor: '#000000',
    fontSize: 24,
  },
  {
    id: 'expanding-brain',
    name: 'Expanding Brain',
    style: 'expanding-brain',
    defaultTexts: [
      'Writing docs',
      'Self-documenting code',
      'Code is the docs',
      'No docs needed',
    ],
    positions: {
      top: { x: 50, y: 12, width: 45, height: 15 },
      middle: { x: 50, y: 37, width: 45, height: 15 },
      bottom: { x: 50, y: 62, width: 45, height: 15 },
    },
    backgroundColor: '#4A90E2',
    textColor: '#FFFFFF',
    fontSize: 18,
  },
  {
    id: 'startup-burnout',
    name: 'Startup Life',
    style: 'top-bottom',
    defaultTexts: ['Building MVP in weekend', 'Reality: Still debugging login'],
    positions: {
      top: { x: 0, y: 15, width: 100, height: 25 },
      bottom: { x: 0, y: 60, width: 100, height: 25 },
    },
    backgroundColor: '#8B00FF',
    textColor: '#FFFFFF',
    fontSize: 28,
  },
  {
    id: 'gen-z-vibes',
    name: 'Gen-Z Mood',
    style: 'custom',
    defaultTexts: ['no cap', 'this is bussin fr fr'],
    positions: {
      top: { x: 10, y: 30, width: 80, height: 20 },
      bottom: { x: 10, y: 50, width: 80, height: 20 },
    },
    backgroundColor: '#FF1493',
    textColor: '#00FF00',
    fontSize: 36,
  },
  {
    id: 'distracted-bf',
    name: 'Distracted Boyfriend',
    style: 'distracted',
    defaultTexts: ['Me', 'New JS framework', 'My current project'],
    positions: {
      left: { x: 10, y: 70, width: 25, height: 15 },
      middle: { x: 40, y: 70, width: 25, height: 15 },
      right: { x: 70, y: 70, width: 25, height: 15 },
    },
    backgroundColor: '#FF6B6B',
    textColor: '#FFFFFF',
    fontSize: 20,
  },
]

export const getTemplateById = (id: string): MemeTemplate | undefined => {
  return memeTemplates.find((template) => template.id === id)
}

export const getTemplateForContext = (context: string): MemeTemplate => {
  const lowerContext = context.toLowerCase()

  if (lowerContext.includes('startup') || lowerContext.includes('burnout')) {
    return memeTemplates.find((t) => t.id === 'startup-burnout') || memeTemplates[0]
  }

  if (lowerContext.includes('drake') || lowerContext.includes('vs') || lowerContext.includes('better')) {
    return memeTemplates.find((t) => t.id === 'drake-style') || memeTemplates[1]
  }

  if (lowerContext.includes('brain') || lowerContext.includes('levels') || lowerContext.includes('evolution')) {
    return memeTemplates.find((t) => t.id === 'expanding-brain') || memeTemplates[2]
  }

  if (lowerContext.includes('distracted') || lowerContext.includes('boyfriend') || lowerContext.includes('choice')) {
    return memeTemplates.find((t) => t.id === 'distracted-bf') || memeTemplates[5]
  }

  // Default to classic
  return memeTemplates[0]
}
