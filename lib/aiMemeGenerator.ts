import { MemeTemplate, getTemplateForContext } from './memeTemplates'

export interface MemeGenerationRequest {
  prompt: string
  tweet?: string
  style?: string
}

export interface MemeGenerationResult {
  template: MemeTemplate
  texts: string[]
  title: string
}

// Simple AI-like text generation (can be replaced with actual OpenAI API)
export async function generateMemeContent(
  request: MemeGenerationRequest
): Promise<MemeGenerationResult> {
  const { prompt, tweet } = request

  // Get appropriate template based on context
  const template = getTemplateForContext(prompt)

  // Parse the prompt to generate meme texts
  const texts = parsePromptToTexts(prompt, tweet, template)

  return {
    template,
    texts,
    title: generateMemeTitle(prompt),
  }
}

function parsePromptToTexts(
  prompt: string,
  tweet: string | undefined,
  template: MemeTemplate
): string[] {
  const lowerPrompt = prompt.toLowerCase()

  // If tweet is provided, use it as content
  if (tweet) {
    const tweetWords = tweet.split(' ')
    const midPoint = Math.ceil(tweetWords.length / 2)
    return [
      tweetWords.slice(0, midPoint).join(' '),
      tweetWords.slice(midPoint).join(' '),
    ]
  }

  // Startup burnout memes
  if (lowerPrompt.includes('startup') && lowerPrompt.includes('burnout')) {
    return [
      'Me: I will take it easy this weekend',
      'Also me: Deploys to prod at 2am',
    ]
  }

  if (lowerPrompt.includes('startup')) {
    return [
      'Building a startup:',
      'Coffee, code, repeat (send help)',
    ]
  }

  // Tech memes
  if (lowerPrompt.includes('code') || lowerPrompt.includes('programming')) {
    return [
      'My code at 3am',
      'Somehow it works tho',
    ]
  }

  if (lowerPrompt.includes('bug') || lowerPrompt.includes('debug')) {
    return [
      'One small bug:',
      'My entire weekend',
    ]
  }

  // Gen-Z vibes
  if (lowerPrompt.includes('gen') || lowerPrompt.includes('genz')) {
    return [
      'this hits different ngl',
      'no cap fr fr',
    ]
  }

  // Work/life
  if (lowerPrompt.includes('work') || lowerPrompt.includes('job')) {
    return [
      'Me pretending to work',
      'While thinking about my side project',
    ]
  }

  // Default clever texts
  return [
    'When someone asks me to explain my code',
    'Me: It just works trust me bro',
  ]
}

function generateMemeTitle(prompt: string): string {
  const keywords = prompt.split(' ').filter((w) => w.length > 3)
  const mainKeyword = keywords[0] || 'meme'
  return `${mainKeyword.charAt(0).toUpperCase() + mainKeyword.slice(1)} Meme`
}

// AI-powered caption suggestions (can integrate with OpenAI)
export async function generateCaptionSuggestions(
  context: string
): Promise<string[]> {
  // This can be replaced with actual OpenAI API calls
  return [
    'no cap this is fire',
    'fr fr no printer',
    'it hits different',
    'not me crying rn',
    'the way I screamed',
    'this is sending me',
    'I am deceased',
    'bestie this is tea',
  ]
}

// For future OpenAI integration
export async function generateWithOpenAI(
  prompt: string,
  apiKey?: string
): Promise<{ topText: string; bottomText: string }> {
  if (!apiKey) {
    throw new Error('OpenAI API key required')
  }

  // TODO: Implement OpenAI integration
  // const openai = new OpenAI({ apiKey })
  // const response = await openai.chat.completions.create({...})

  return {
    topText: 'Generated top text',
    bottomText: 'Generated bottom text',
  }
}
