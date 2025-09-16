import React from 'react'
import { Zap } from 'lucide-react'
import { useUser } from '../context/UserContext'

const CreditCounter = ({ variant = 'inline' }) => {
  const { credits, subscriptionTier, setShowSubscriptionModal } = useUser()

  const getTierInfo = () => {
    switch (subscriptionTier) {
      case 'pro':
        return { name: 'Pro', color: 'text-blue-600' }
      case 'business':
        return { name: 'Business', color: 'text-purple-600' }
      default:
        return { name: 'Free', color: 'text-gray-600' }
    }
  }

  const tierInfo = getTierInfo()

  if (variant === 'header') {
    return (
      <div className="flex items-center space-x-2">
        <div className="flex items-center space-x-1 px-3 py-1 bg-gray-100 rounded-md">
          <Zap className="w-4 h-4 text-yellow-500" />
          <span className="text-sm font-medium">{credits}</span>
        </div>
        <span className={`text-sm ${tierInfo.color}`}>{tierInfo.name}</span>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-between p-4 bg-surface rounded-lg border">
      <div className="flex items-center space-x-2">
        <Zap className="w-5 h-5 text-yellow-500" />
        <div>
          <p className="font-medium">{credits} Credits</p>
          <p className="text-sm text-gray-600">{tierInfo.name} Plan</p>
        </div>
      </div>
      
      {subscriptionTier === 'free' && (
        <button
          onClick={() => setShowSubscriptionModal(true)}
          className="text-sm text-primary hover:text-primary/80 font-medium"
        >
          Upgrade
        </button>
      )}
    </div>
  )
}

export default CreditCounter