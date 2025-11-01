# AI Meme Studio - Gen Z Edition 🔥

> no cap, this is the most fire meme generator fr fr

A Gen-Z friendly AI-powered meme studio where you can create viral memes using natural language. Just say "Make a meme about startup burnout using my tweet" and watch the magic happen!

## Features ✨

### Core Features
- 🤖 **AI-Powered Generation**: Natural language input for meme creation
- 🎨 **Mini Canvas Studio**: Canva-like interface for meme editing
- 📝 **Auto-Captioning**: AI suggests captions based on context
- 🎭 **Multiple Templates**: Classic, Drake, Distracted Boyfriend, Expanding Brain, and more
- 📤 **Export Options**: Download as PNG (more formats coming soon)
- 💫 **Gen-Z UI**: Modern, gradient-rich, vibey interface

### Coming Soon
- 🚀 **Auto-Post to Socials**: Direct posting to Twitter, Instagram, TikTok
- 💰 **Meme Packs**: Premium template bundles
- 📊 **Ad Bundles**: Sponsored meme campaigns
- 🎯 **Analytics**: Track your meme performance
- 🔥 **Viral Optimization**: AI-powered virality predictions

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Canvas**: HTML5 Canvas API
- **AI**: Custom text parsing (OpenAI integration ready)
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Creating Your First Meme

1. **Enter a prompt**: "Make a meme about startup burnout"
2. **Optional**: Paste a tweet to use as content
3. **Click Generate**: AI selects the best template and generates captions
4. **Customize**: Edit text, change templates, adjust styling
5. **Export**: Download your meme as PNG

### Template Types

- **Classic Meme**: Top/bottom text format
- **Drake Format**: Two-panel comparison
- **Distracted Boyfriend**: Three-caption format
- **Expanding Brain**: Progressive enlightenment
- **Gen-Z Vibes**: Custom Gen-Z themed templates
- **Startup Life**: Tech/startup specific memes

## Monetization Strategy 💰

### Meme Packs

| Pack | Price | Templates | Features |
|------|-------|-----------|----------|
| Free Starter | $0 | 2 | Basic templates, watermarked |
| Starter Pack | $9.99 | 4 | No watermark, custom fonts |
| Pro Creator | $29.99 | 6+ | Auto-post, AI captions, analytics |
| Ultimate | $99.99 | All | API access, white-label, 1-on-1 support |

### Ad Bundles

| Bundle | Price | Credits | Platforms |
|--------|-------|---------|-----------|
| Starter Ads | $49.99 | 10 posts | Instagram, Twitter |
| Growth Bundle | $199.99 | 50 posts | All major platforms |
| Enterprise | $999.99 | 300+ posts | Custom campaigns |

## Project Structure

```
AIMeme/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Landing page
│   ├── globals.css         # Global styles
│   └── api/
│       └── export/
│           └── route.ts    # Export API endpoint
├── components/
│   ├── MemeStudio.tsx      # Main studio component
│   ├── MemeCanvas.tsx      # Canvas renderer
│   ├── TemplateSelector.tsx # Template picker
│   ├── TextEditor.tsx      # Text editing panel
│   └── ExportPanel.tsx     # Export controls
├── lib/
│   ├── memeTemplates.ts    # Template definitions
│   ├── aiMemeGenerator.ts  # AI generation logic
│   └── memePacks.ts        # Monetization data
├── public/                 # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## Customization

### Adding New Templates

Edit `lib/memeTemplates.ts`:

```typescript
{
  id: 'my-template',
  name: 'My Template',
  style: 'custom',
  defaultTexts: ['Top text', 'Bottom text'],
  positions: {
    top: { x: 0, y: 20, width: 100, height: 20 },
    bottom: { x: 0, y: 60, width: 100, height: 20 },
  },
  backgroundColor: '#000000',
  textColor: '#FFFFFF',
  fontSize: 32,
}
```

### Integrating OpenAI

1. Add your API key to `.env.local`:
```env
OPENAI_API_KEY=your_key_here
```

2. Update `lib/aiMemeGenerator.ts` to use OpenAI API

## Future Roadmap 🚀

### Phase 1 (Current)
- ✅ Basic meme generation
- ✅ Template system
- ✅ Export functionality
- ✅ Gen-Z UI

### Phase 2
- [ ] OpenAI integration for better captions
- [ ] More template types
- [ ] GIF export
- [ ] Video meme support

### Phase 3
- [ ] Social media auto-posting
- [ ] User accounts & saved memes
- [ ] Meme pack marketplace
- [ ] Analytics dashboard

### Phase 4
- [ ] Mobile app
- [ ] API for developers
- [ ] White-label solutions
- [ ] Enterprise features

## Contributing

This is a personal project, but feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## License

MIT License - feel free to use this for your own projects!

## Support

- 📧 Email: support@aimemestudio.com (placeholder)
- 💬 Discord: Coming soon
- 🐦 Twitter: @AIMemeStudio (placeholder)

---

Built with 💜 for the meme creators

*no cap, this README slaps fr fr* 🔥
