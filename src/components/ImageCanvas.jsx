import React, { useState } from 'react'
import { Download, Edit, Copy, Trash2, RotateCcw, Crop, Palette, Type, Layers } from 'lucide-react'
import { useProjects } from '../context/ProjectContext'
import ImageEditor from './ImageEditor'

const ImageCanvas = () => {
  const { generations } = useProjects()
  const [selectedImage, setSelectedImage] = useState(null)
  const [showEditor, setShowEditor] = useState(false)

  const handleEdit = (generation) => {
    setSelectedImage(generation)
    setShowEditor(true)
  }

  const handleDownload = (imageUrl, filename) => {
    const link = document.createElement('a')
    link.href = imageUrl
    link.download = filename || 'generated-image.png'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  if (generations.length === 0) {
    return (
      <div className="card text-center py-12">
        <div className="space-y-4">
          <div className="w-24 h-24 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
            <Layers className="w-12 h-12 text-gray-400" />
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2">No images generated yet</h3>
            <p className="text-gray-600">
              Use the prompt input above to create your first AI-generated image
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold">Generated Images</h2>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {generations.map((generation) => (
            <div key={generation.id} className="card group">
              <div className="aspect-square mb-4 relative overflow-hidden rounded-md bg-gray-100">
                <img
                  src={generation.outputImage}
                  alt={generation.prompt}
                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                />
                
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                  <button
                    onClick={() => handleEdit(generation)}
                    className="p-2 bg-white/20 backdrop-blur-sm rounded-md hover:bg-white/30 transition-colors"
                    title="Edit"
                  >
                    <Edit className="w-5 h-5 text-white" />
                  </button>
                  
                  <button
                    onClick={() => handleDownload(generation.outputImage, `generated-${generation.id}.png`)}
                    className="p-2 bg-white/20 backdrop-blur-sm rounded-md hover:bg-white/30 transition-colors"
                    title="Download"
                  >
                    <Download className="w-5 h-5 text-white" />
                  </button>
                  
                  <button
                    onClick={() => navigator.clipboard.writeText(generation.outputImage)}
                    className="p-2 bg-white/20 backdrop-blur-sm rounded-md hover:bg-white/30 transition-colors"
                    title="Copy URL"
                  >
                    <Copy className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>
              
              <div className="space-y-2">
                <p className="text-sm text-gray-600 line-clamp-2">
                  {generation.prompt}
                </p>
                
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{generation.modelUsed}</span>
                  <span>{new Date(generation.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showEditor && selectedImage && (
        <ImageEditor
          image={selectedImage}
          onClose={() => setShowEditor(false)}
        />
      )}
    </>
  )
}

export default ImageCanvas