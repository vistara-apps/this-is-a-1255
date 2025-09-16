import React, { useState } from 'react'
import { X, Download, RotateCcw, Crop, Palette, Type, Layers, Save } from 'lucide-react'

const ImageEditor = ({ image, onClose }) => {
  const [activetool, setActiveTool] = useState(null)
  const [editedImage, setEditedImage] = useState(image.outputImage)

  const tools = [
    { id: 'crop', icon: Crop, name: 'Crop' },
    { id: 'inpaint', icon: Palette, name: 'Inpaint' },
    { id: 'outpaint', icon: Layers, name: 'Outpaint' },
    { id: 'text', icon: Type, name: 'Add Text' },
    { id: 'background', icon: RotateCcw, name: 'Remove Background' },
  ]

  const handleToolSelect = (toolId) => {
    setActiveTool(activeTool === toolId ? null : toolId)
  }

  const handleSave = () => {
    // In a real app, this would save the edited image
    console.log('Saving edited image...')
    onClose()
  }

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = editedImage
    link.download = `edited-${image.id}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-surface rounded-lg max-w-6xl max-h-[90vh] w-full overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-lg font-semibold">Image Editor</h3>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleSave}
              className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>Save</span>
            </button>
            
            <button
              onClick={handleDownload}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download</span>
            </button>
            
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-md transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex">
          {/* Toolbar */}
          <div className="w-64 border-r p-4 space-y-2">
            <h4 className="font-medium mb-4">Editing Tools</h4>
            
            {tools.map((tool) => (
              <button
                key={tool.id}
                onClick={() => handleToolSelect(tool.id)}
                className={`w-full flex items-center space-x-3 p-3 rounded-md transition-colors text-left ${
                  activeTool === tool.id
                    ? 'bg-primary text-white'
                    : 'hover:bg-gray-100'
                }`}
              >
                <tool.icon className="w-5 h-5" />
                <span>{tool.name}</span>
              </button>
            ))}
          </div>

          {/* Canvas Area */}
          <div className="flex-1 p-4">
            <div className="bg-gray-50 rounded-lg p-4 h-[600px] flex items-center justify-center">
              <img
                src={editedImage}
                alt="Editing"
                className="max-w-full max-h-full object-contain rounded-md shadow-lg"
              />
            </div>
            
            {activeTool && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <h5 className="font-medium mb-2 capitalize">{activetool} Settings</h5>
                <p className="text-sm text-gray-600">
                  Tool settings and controls would appear here in a production app.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Original Prompt */}
        <div className="p-4 border-t bg-gray-50">
          <p className="text-sm text-gray-600">
            <strong>Original prompt:</strong> {image.prompt}
          </p>
        </div>
      </div>
    </div>
  )
}

export default ImageEditor