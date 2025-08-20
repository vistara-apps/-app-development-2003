import React from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { Palette, FolderOpen, Settings, User } from 'lucide-react'

const AppShell = () => {
  const location = useLocation()
  
  const navigation = [
    { name: 'Dashboard', href: '/app', icon: Palette },
    { name: 'Library', href: '/app/library', icon: FolderOpen },
  ]
  
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-gray-200">
        <div className="container">
          <div className="flex items-center justify-between h-16">
            <Link to="/app" className="text-heading text-primary">
              CanvasFlow
            </Link>
            
            <nav className="flex space-x-8">
              {navigation.map((item) => {
                const Icon = item.icon
                const isActive = location.pathname === item.href
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-primary bg-primary/10'
                        : 'text-gray-600 hover:text-primary hover:bg-primary/5'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </nav>
            
            <div className="flex items-center space-x-4">
              <button className="btn-secondary text-sm">
                <User className="w-4 h-4 mr-2" />
                Account
              </button>
            </div>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}

export default AppShell