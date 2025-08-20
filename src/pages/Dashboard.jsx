import React from 'react'
import { Link } from 'react-router-dom'
import { Plus, Play, Folder, Clock } from 'lucide-react'
import useAppStore from '../store/useAppStore'

const Dashboard = () => {
  const { projects, drawings, user } = useAppStore()
  
  const stats = [
    { label: 'Total Drawings', value: drawings.length, icon: Folder },
    { label: 'Active Projects', value: projects.length, icon: Play },
    { label: 'Subscription', value: user.subscriptionTier, icon: Clock },
  ]
  
  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-display text-gray-900 mb-2">Welcome back!</h1>
        <p className="text-body text-gray-600">Create amazing animations from your drawings</p>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 capitalize">{stat.value}</p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
              </div>
            </div>
          )
        })}
      </div>
      
      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Projects */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-heading">Recent Projects</h2>
            <Link to="/app/library" className="text-primary hover:text-primary/80 text-sm font-medium">
              View all
            </Link>
          </div>
          
          {projects.length > 0 ? (
            <div className="space-y-4">
              {projects.slice(0, 3).map((project) => (
                <Link
                  key={project.projectId}
                  to={`/app/project/${project.projectId}`}
                  className="flex items-center p-4 border border-gray-200 rounded-md hover:border-primary transition-colors"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center mr-4">
                    <Play className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{project.projectName}</h3>
                    <p className="text-sm text-gray-600">
                      {project.drawingOrder.length} drawings • {project.animationSettings.template}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Play className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">No projects yet</p>
              <Link to="/app/library" className="btn-primary">
                Create Your First Project
              </Link>
            </div>
          )}
        </div>
        
        {/* Quick Start */}
        <div className="card">
          <h2 className="text-heading mb-6">Quick Start</h2>
          <div className="space-y-4">
            <Link
              to="/app/library"
              className="flex items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary transition-colors group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4 group-hover:bg-primary/20 transition-colors">
                <Plus className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Upload Drawings</h3>
                <p className="text-sm text-gray-600">Add your artwork to get started</p>
              </div>
            </Link>
            
            <div className="flex items-center p-4 border border-gray-200 rounded-lg opacity-50">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mr-4">
                <Play className="w-6 h-6 text-gray-400" />
              </div>
              <div>
                <h3 className="font-medium text-gray-500">Create Animation</h3>
                <p className="text-sm text-gray-400">Upload drawings first</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard