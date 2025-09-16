import React from 'react'
import { Menu, User, Zap, Settings } from 'lucide-react'
import { useUser } from '../context/UserContext'
import CreditCounter from './CreditCounter'

const Header = ({ sidebarOpen, setSidebarOpen }) => {
  const { user, setShowAuthModal, setShowSubscriptionModal, logout } = useUser()

  return (
    <header className="bg-surface border-b border-gray-200 px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-md hover:bg-gray-100 lg:hidden"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-md flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-text">ImageForge AI</h1>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <CreditCounter variant="header" />
          
          {user ? (
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowSubscriptionModal(true)}
                className="hidden sm:flex items-center space-x-1 px-3 py-2 text-sm bg-accent/10 text-accent rounded-md hover:bg-accent/20 transition-colors"
              >
                <Zap className="w-4 h-4" />
                <span>Upgrade</span>
              </button>
              
              <button
                onClick={logout}
                className="flex items-center space-x-2 px-3 py-2 rounded-md hover:bg-gray-100 transition-colors"
              >
                <User className="w-5 h-5" />
                <span className="hidden sm:block">Account</span>
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowAuthModal(true)}
              className="btn-primary"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header