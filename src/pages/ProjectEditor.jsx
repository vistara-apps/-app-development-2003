import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Play, Download, Settings } from 'lucide-react'
import useAppStore from '../store/useAppStore'
import SortableList from '../components/SortableList'
import AnimationPreview from '../components/AnimationPreview'
import ExportSettings from '../components/ExportSettings'

const ProjectEditor = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getProjectById, updateProject, getDrawingsByIds } = useAppStore()
  const [showSettings, setShowSettings] = useState(false)
  
  const project = getProjectById(id)
  
  if (!project) {
    return (
      <div className="container py-8">
        <div className="text-center">
          <h1 className="text-heading text-gray-900 mb-4">Project not found</h1>
          <button onClick={() => navigate('/app')} className="btn-primary">
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }
  
  const projectDrawings = getDrawingsByIds(project.drawingOrder)
  
  const handleReorder = (newOrder) => {
    updateProject(id, { drawingOrder: newOrder })
  }
  
  const handleSettingsChange = (newSettings) => {
    updateProject(id, { animationSettings: { ...project.animationSettings, ...newSettings } })
  }
  
  return (
    <div className="container py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/app')}
            className="p-2 hover:bg-gray-100 rounded-md"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-display text-gray-900">{project.projectName}</h1>
            <p className="text-body text-gray-600">
              {projectDrawings.length} drawings • {project.animationSettings.template}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowSettings(true)}
            className="btn-secondary"
          >
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </button>
          <button className="btn-primary">
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Drawing Sequence */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-heading">Drawing Sequence</h2>
            <span className="text-sm text-gray-600">{projectDrawings.length} drawings</span>
          </div>
          
          <SortableList
            items={projectDrawings}
            onReorder={handleReorder}
            variant="projectItems"
          />
        </div>
        
        {/* Animation Preview */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-heading">Animation Preview</h2>
            <button className="text-primary hover:text-primary/80">
              <Play className="w-5 h-5" />
            </button>
          </div>
          
          <AnimationPreview
            drawings={projectDrawings}
            settings={project.animationSettings}
          />
        </div>
      </div>
      
      {/* Export Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-surface rounded-lg p-6 max-w-2xl w-full mx-4">
            <h2 className="text-heading mb-4">Animation Settings</h2>
            <ExportSettings
              settings={project.animationSettings}
              onChange={handleSettingsChange}
            />
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowSettings(false)}
                className="btn-secondary"
              >
                Close
              </button>
              <button
                onClick={() => setShowSettings(false)}
                className="btn-primary"
              >
                Apply Settings
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProjectEditor