import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Upload, Shuffle, Zap, Share } from 'lucide-react'

const LandingPage = () => {
  const features = [
    {
      icon: Upload,
      title: 'Batch Upload & Tagging',
      description: 'Upload multiple drawings at once and organize them with smart tagging'
    },
    {
      icon: Shuffle,
      title: 'Flexible Reordering',
      description: 'Drag and drop to arrange your drawings in the perfect sequence'
    },
    {
      icon: Zap,
      title: 'Animation Templates',
      description: 'Apply professional animation effects with just one click'
    },
    {
      icon: Share,
      title: 'Social Media Ready',
      description: 'Export in perfect formats for Instagram, TikTok, and more'
    }
  ]
  
  const pricing = [
    {
      name: 'Free',
      price: '$0',
      features: ['5 animations per month', '100MB storage', 'Basic templates']
    },
    {
      name: 'Pro',
      price: '$10',
      features: ['Unlimited animations', '5GB storage', 'All templates', 'HD exports']
    },
    {
      name: 'Creator',
      price: '$25',
      features: ['Everything in Pro', 'Priority support', 'Exclusive templates', 'Custom branding']
    }
  ]
  
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface/80 backdrop-blur-sm border-b border-gray-200">
        <div className="container">
          <div className="flex items-center justify-between h-16">
            <div className="text-heading text-primary">CanvasFlow</div>
            <Link to="/app" className="btn-primary">
              Get Started
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </header>
      
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5">
        <div className="container text-center">
          <h1 className="text-display text-gray-900 mb-6 max-w-4xl mx-auto">
            Turn your drawings into shareable social media animations, effortlessly
          </h1>
          <p className="text-body text-gray-600 mb-8 max-w-2xl mx-auto">
            Upload your artwork, arrange with intuitive drag-and-drop, apply professional animation templates, 
            and export ready-to-share content for all major social platforms.
          </p>
          <Link to="/app" className="btn-primary text-lg px-8 py-4">
            Start Creating
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>
      
      {/* Features */}
      <section className="py-20">
        <div className="container">
          <h2 className="text-heading text-center mb-12">Everything you need to animate your art</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="card text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
      
      {/* Pricing */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <h2 className="text-heading text-center mb-12">Simple, transparent pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {pricing.map((plan, index) => (
              <div key={index} className={`card ${index === 1 ? 'ring-2 ring-primary' : ''}`}>
                <h3 className="font-semibold text-lg mb-2">{plan.name}</h3>
                <div className="text-display text-primary mb-4">{plan.price}<span className="text-sm text-gray-600">/month</span></div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="text-sm text-gray-600">✓ {feature}</li>
                  ))}
                </ul>
                <button className={index === 1 ? 'btn-primary w-full' : 'btn-secondary w-full'}>
                  {index === 0 ? 'Start Free' : 'Subscribe'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-12 bg-surface border-t">
        <div className="container text-center">
          <div className="text-heading text-primary mb-4">CanvasFlow</div>
          <p className="text-gray-600">Turn your drawings into shareable social media animations, effortlessly.</p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage