'use client'

import { MemeTemplate } from '@/lib/memeTemplates'
import { Check } from 'lucide-react'

interface TemplateSelectorProps {
  templates: MemeTemplate[]
  selectedTemplate: MemeTemplate
  onSelectTemplate: (template: MemeTemplate) => void
}

export default function TemplateSelector({
  templates,
  selectedTemplate,
  onSelectTemplate,
}: TemplateSelectorProps) {
  return (
    <div className="glass-morphism p-6 rounded-2xl">
      <h3 className="text-white font-semibold mb-4">Templates</h3>
      <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => onSelectTemplate(template)}
            className={`w-full p-4 rounded-lg text-left transition-all transform hover:scale-[1.02] ${
              selectedTemplate.id === template.id
                ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
                : 'bg-white/10 hover:bg-white/20 text-white/80'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">{template.name}</div>
                <div className="text-xs opacity-75 mt-1">
                  {template.style.replace('-', ' ')}
                </div>
              </div>
              {selectedTemplate.id === template.id && (
                <Check className="w-5 h-5" />
              )}
            </div>

            {/* Mini preview of template style */}
            <div className="mt-3 p-2 rounded" style={{ backgroundColor: template.backgroundColor + '40' }}>
              <div className="text-xs space-y-1">
                {template.defaultTexts.slice(0, 2).map((text, idx) => (
                  <div
                    key={idx}
                    className="truncate opacity-60"
                    style={{ color: template.textColor }}
                  >
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
