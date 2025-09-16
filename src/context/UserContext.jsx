import React, { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [credits, setCredits] = useState(10) // Free tier credits
  const [subscriptionTier, setSubscriptionTier] = useState('free')
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false)

  // Mock user authentication
  const login = (userData) => {
    setUser(userData)
    setShowAuthModal(false)
  }

  const logout = () => {
    setUser(null)
    setCredits(10)
    setSubscriptionTier('free')
  }

  const useCredits = (amount = 1) => {
    if (credits >= amount) {
      setCredits(prev => prev - amount)
      return true
    }
    return false
  }

  const addCredits = (amount) => {
    setCredits(prev => prev + amount)
  }

  const upgradeTier = (newTier) => {
    setSubscriptionTier(newTier)
    // Add credits based on tier
    const tierCredits = {
      pro: 500,
      business: 2000
    }
    if (tierCredits[newTier]) {
      addCredits(tierCredits[newTier])
    }
    setShowSubscriptionModal(false)
  }

  const value = {
    user,
    credits,
    subscriptionTier,
    showAuthModal,
    showSubscriptionModal,
    setShowAuthModal,
    setShowSubscriptionModal,
    login,
    logout,
    useCredits,
    addCredits,
    upgradeTier
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}