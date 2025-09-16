import React, { useState, useRef } from 'react'
import { Send, Mic, Upload, Image, Type, Volume2, MicOff } from 'lucide-react'
import { useUser } from '../context/UserContext'
import { useProjects } from '../context/ProjectContext'
import { generateImage } from '../services/aiService'

const PromptInput = () => {
  const [prompt, setPrompt] = useState('')
  const [negativePrompt, setNegativePrompt] = useState('')
  const [inputMode, setInputMode] = useState('text') // text, voice, image
  const [isListening, setIsListening] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [uploadedImage, setUploadedImage] = useState(null)
  const fileInputRef = useRef(null)
  
  const { useCredits, credits, setShowAuthModal, user } = useUser()
  const { addGeneration } = useProjects()

  // Speech recognition setup
  const startVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Speech recognition not supported in this browser')
      return
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    
    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = 'en-US'

    recognition.onstart = () => {
      setIsListening(true)
    }

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      setPrompt(transcript)
      setIsListening(false)
    }

    recognition.onerror = () => {
      setIsListening(false)
    }

    recognition.onend = () => {
      setIsListening(false)
    }

    recognition.start()
  }

  const handleImageUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedImage(e.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleGenerate = async () => {
    if (!user) {
      setShowAuthModal(true)
      return
    }

    if (!prompt.trim() && !uploadedImage) {
      alert('Please enter a prompt or upload an image')
      return
    }

    if (!useCredits(1)) {
      alert('Insufficient credits. Please upgrade your plan.')
      return
    }

    setIsGenerating(true)
    
    try {
      const imageUrl = await generateImage(prompt, negativePrompt, uploadedImage)
      
      addGeneration({
        prompt,
        negativePrompt,
        inputImage: uploadedImage,
        outputImage: imageUrl,
        modelUsed: 'DALL-E 3'
      })
      
      // Clear inputs after successful generation
      setPrompt('')
      setNegativePrompt('')
      setUploadedImage(null)
      
    } catch (error) {
      console.error('Generation failed:', error)
      alert('Failed to generate image. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="card space-y-6">
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
        <button
          onClick={() => setInputMode('text')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
            inputMode === 'text' 
              ? 'bg-primary text-white' 
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <Type className="w-4 h-4" />
          <span>Text</span>
        </button>
        
        <button
          onClick={() => setInputMode('voice')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
            inputMode === 'voice' 
              ? 'bg-primary text-white' 
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <Mic className="w-4 h-4" />
          <span>Voice</span>
        </button>
        
        <button
          onClick={() => setInputMode('image')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
            inputMode === 'image' 
              ? 'bg-primary text-white' 
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <Image className="w-4 h-4" />
          <span>Image</span>
        </button>
      </div>

      {inputMode === 'text' && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Describe what you want to create</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="A serene mountain landscape at sunrise with misty valleys..."
              className="input-field resize-none h-24"
              rows={3}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Negative prompt (optional)</label>
            <input
              type="text"
              value={negativePrompt}
              onChange={(e) => setNegativePrompt(e.target.value)}
              placeholder="blurry, low quality, distorted..."
              className="input-field"
            />
          </div>
        </div>
      )}

      {inputMode === 'voice' && (
        <div className="space-y-4">
          <div className="text-center p-8 border-2 border-dashed border-gray-300 rounded-lg">
            <div className="space-y-4">
              <button
                onClick={startVoiceInput}
                disabled={isListening}
                className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors ${
                  isListening 
                    ? 'bg-red-500 text-white animate-pulse' 
                    : 'bg-primary text-white hover:bg-primary/90'
                }`}
              >
                {isListening ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
              </button>
              
              <div>
                <p className="font-medium">
                  {isListening ? 'Listening...' : 'Click to start voice input'}
                </p>
                <p className="text-sm text-gray-600">
                  Speak your image description clearly
                </p>
              </div>
            </div>
          </div>
          
          {prompt && (
            <div>
              <label className="block text-sm font-medium mb-2">Transcribed prompt</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="input-field resize-none h-20"
                rows={2}
              />
            </div>
          )}
        </div>
      )}

      {inputMode === 'image' && (
        <div className="space-y-4">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-primary transition-colors"
          >
            {uploadedImage ? (
              <div className="space-y-4">
                <img 
                  src={uploadedImage} 
                  alt="Uploaded" 
                  className="max-h-40 mx-auto rounded-md"
                />
                <p className="text-sm text-gray-600">Click to change image</p>
              </div>
            ) : (
              <div className="space-y-4">
                <Upload className="w-12 h-12 mx-auto text-gray-400" />
                <div>
                  <p className="font-medium">Upload an image</p>
                  <p className="text-sm text-gray-600">
                    Use as reference or for style transfer
                  </p>
                </div>
              </div>
            )}
          </div>
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
          
          <div>
            <label className="block text-sm font-medium mb-2">
              Additional description (optional)
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Modify this image to have a sunset background..."
              className="input-field resize-none h-20"
              rows={2}
            />
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="text-sm text-gray-600">
          <p>Cost: 1 credit • {credits} credits remaining</p>
        </div>
        
        <button
          onClick={handleGenerate}
          disabled={isGenerating || (!prompt.trim() && !uploadedImage)}
          className="btn-primary w-full sm:w-auto flex items-center justify-center space-x-2"
        >
          {isGenerating ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Generate Image</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default PromptInput