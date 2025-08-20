import React from 'react'
import { Monitor, Smartphone, Square } from 'lucide-react'

const ExportSettings = ({ settings, onChange }) => {
  const templates = [
    { id: 'fadeIn', name: 'Fade In', description: 'Smooth opacity transition' },
    { id: 'slideIn', name: 'Slide In', description: 'Slides from right to left' },
    { id: 'bounce', name: 'Bounce', description: 'Bouncy scale animation' },
    { id: 'zoom', name: 'Zoom', description: 'Scale transition effect' },
  ]
  
  const aspectRatios = [
    { id: 'square', name: 'Square (1:1)', icon: Square, description: 'Perfect for Instagram posts' },
    { id: 'vertical', name: 'Vertical (9:16)', icon: Smartphone, description: 'Stories, Reels, TikTok' },
    { id: 'horizontal', name: 'Horizontal (16:9)', icon: Monitor, description: 'YouTube, Twitter' },
  ]
  
  const durations = [
    { value: 1000, label: '1 second' },
    { value: 2000, label: '2 seconds' },
    { value: 3000, label: '3 seconds' },
    { value: 5000, label: '5 seconds' },
  ]
  
  return (
    <div className="space-y-6">
      {/* Animation Template */}
      <div>
        <h3 className="font-medium text-gray-900 mb-3">Animation Template</h3>
        <div className="grid grid-cols-2 gap-3">
          {templates.map((template) => (
            <button
              key={template.id}
              onClick={() => onChange({ template: template.id })}
              className={`p-4 border rounded-lg text-left transition-colors ${
                settings.template === template.id
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="font-medium text-gray-900">{template.name}</div>
              <div className="text-sm text-gray-600 mt-1">{template.description}</div>
            </button>
          ))}
        </div>
      </div>
      
      {/* Aspect Ratio */}
      <div>
        <h3 className="font-medium text-gray-900 mb-3">Aspect Ratio</h3>
        <div className="space-y-2">
          {aspectRatios.map((ratio) => {
            const Icon = ratio.icon
            return (
              <button
                key={ratio.id}
                onClick={() => onChange({ aspectRatio: ratio.id })}
                className={`w-full flex items-center space-x-3 p-3 border rounded-lg text-left transition-colors ${
                  settings.aspectRatio === ratio.id
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Icon className="w-5 h-5 text-gray-600" />
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{ratio.name}</div>
                  <div className="text-sm text-gray-600">{ratio.description}</div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
      
      {/* Duration */}
      <div>
        <h3 className="font-medium text-gray-900 mb-3">Animation Duration</h3>
        <div className="grid grid-cols-2 gap-2">
          {durations.map((duration) => (
            <button
              key={duration.value}
              onClick={() => onChange({ duration: duration.value })}
              className={`p-3 border rounded-lg text-center transition-colors ${
                settings.duration === duration.value
                  ? 'border-primary bg-primary/5 text-primary'
                  : 'border-gray-200 hover:border-gray-300 text-gray-900'
              }`}
            >
              {duration.label}
            </button>
          ))}
        </div>
      </div>
      
      {/* Loop */}
      <div>
        <label className="flex items-center space-x-3">
          <input
            type="checkbox"
            checked={settings.loop}
            onChange={(e) => onChange({ loop: e.target.checked })}
            className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
          />
          <div>
            <div className="font-medium text-gray-900">Loop Animation</div>
            <div className="text-sm text-gray-600">Automatically restart when finished</div>
          </div>
        </label>
      </div>
    </div>
  )
}

export default ExportSettings