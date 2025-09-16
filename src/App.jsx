import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import PromptInput from './components/PromptInput'
import ImageCanvas from './components/ImageCanvas'
import ProjectSidebar from './components/ProjectSidebar'
import AuthModal from './components/AuthModal'
import SubscriptionModal from './components/SubscriptionModal'
import { UserProvider } from './context/UserContext'
import { ProjectProvider } from './context/ProjectContext'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  
  return (
    <UserProvider>
      <ProjectProvider>
        <div className="min-h-screen bg-bg">
          <Header 
            sidebarOpen={sidebarOpen} 
            setSidebarOpen={setSidebarOpen} 
          />
          
          <div className="flex">
            <ProjectSidebar 
              isOpen={sidebarOpen} 
              onClose={() => setSidebarOpen(false)} 
            />
            
            <main className="flex-1 p-4 sm:p-6 lg:p-8">
              <div className="max-w-6xl mx-auto space-y-8">
                <div className="text-center space-y-4">
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text">
                    Craft stunning visuals from text, voice, and images
                  </h1>
                  <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    An AI-powered image generation and editing tool for content creators, 
                    marketers, and e-commerce businesses.
                  </p>
                </div>
                
                <PromptInput />
                <ImageCanvas />
              </div>
            </main>
          </div>
          
          <AuthModal />
          <SubscriptionModal />
        </div>
      </ProjectProvider>
    </UserProvider>
  )
}

export default App