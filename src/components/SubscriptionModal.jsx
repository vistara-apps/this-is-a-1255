import React from 'react'
import { X, Check, Zap, Star, Crown } from 'lucide-react'
import { useUser } from '../context/UserContext'

const SubscriptionModal = () => {
  const { showSubscriptionModal, setShowSubscriptionModal, subscriptionTier, upgradeTier } = useUser()

  if (!showSubscriptionModal) return null

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: 'forever',
      icon: Zap,
      iconColor: 'text-gray-500',
      bgColor: 'bg-gray-100',
      features: [
        '10 generations per month',
        'Basic image editing',
        'Standard quality',
        'Community support'
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$15',
      period: 'per month',
      icon: Star,
      iconColor: 'text-blue-500',
      bgColor: 'bg-blue-100',
      popular: true,
      features: [
        '500 generations per month',
        'Advanced editing suite',
        'High quality output',
        'Priority processing',
        'Email support',
        'Version history'
      ]
    },
    {
      id: 'business',
      name: 'Business',
      price: '$49',
      period: 'per month',
      icon: Crown,
      iconColor: 'text-purple-500',
      bgColor: 'bg-purple-100',
      features: [
        '2000 generations per month',
        'All editing tools',
        'Ultra-high quality',
        'Instant processing',
        'API access',
        'Team collaboration',
        'Priority support',
        'Custom models'
      ]
    }
  ]

  const handleUpgrade = (planId) => {
    if (planId !== 'free') {
      // In a real app, this would integrate with Stripe
      upgradeTier(planId)
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-surface rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-semibold">Choose Your Plan</h2>
          <button
            onClick={() => setShowSubscriptionModal(false)}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan) => {
              const Icon = plan.icon
              const isCurrentPlan = subscriptionTier === plan.id
              
              return (
                <div
                  key={plan.id}
                  className={`relative border-2 rounded-lg p-6 transition-all ${
                    plan.popular 
                      ? 'border-primary shadow-lg scale-105' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </div>
                  )}

                  <div className="text-center">
                    <div className={`w-16 h-16 mx-auto ${plan.bgColor} rounded-full flex items-center justify-center mb-4`}>
                      <Icon className={`w-8 h-8 ${plan.iconColor}`} />
                    </div>
                    
                    <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                    
                    <div className="mb-4">
                      <span className="text-3xl font-bold">{plan.price}</span>
                      <span className="text-gray-600 ml-1">/{plan.period}</span>
                    </div>

                    <ul className="space-y-3 mb-6 text-left">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <Check className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => handleUpgrade(plan.id)}
                      disabled={isCurrentPlan}
                      className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${
                        isCurrentPlan
                          ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                          : plan.popular
                          ? 'bg-primary text-white hover:bg-primary/90'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {isCurrentPlan ? 'Current Plan' : plan.id === 'free' ? 'Downgrade' : 'Upgrade'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              All plans include secure cloud storage and regular feature updates.
            </p>
            <p className="text-sm text-gray-600 mt-2">
              Cancel anytime. No hidden fees.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SubscriptionModal