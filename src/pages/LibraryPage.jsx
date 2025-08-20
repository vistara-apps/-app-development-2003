import React, { useState } from 'react'
import { Upload, Search, Tag, Grid, List, Plus } from 'lucide-react'
import useAppStore from '../store/useAppStore'
import UploadArea from '../components/UploadArea'
import TagInput from '../components/TagInput'
import DrawingGrid from '../components/DrawingGrid'

const LibraryPage = () => {
  const { drawings, addDrawing, updateDrawing, deleteDrawing } = useAppStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTags, setSelectedTags] = useState([])
  const [viewMode, setViewMode] = useState('grid')
  const [showUpload, setShowUpload] = useState(false)
  
  // Get all unique tags
  const allTags = [...new Set(drawings.flatMap(drawing => drawing.tags))]
  
  // Filter drawings
  const filteredDrawings = drawings.filter(drawing => {
    const matchesSearch = drawing.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         drawing.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesTags = selectedTags.length === 0 || 
                       selectedTags.some(tag => drawing.tags.includes(tag))
    return matchesSearch && matchesTags
  })
  
  const handleUpload = (files) => {
    files.forEach(file => {
      addDrawing({
        userId: 'user-1',
        fileName: file.name,
        tags: [],
        storageURL: URL.createObjectURL(file),
      })
    })
    setShowUpload(false)
  }
  
  return (
    <div className="container py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-display text-gray-900 mb-2">Drawing Library</h1>
          <p className="text-body text-gray-600">Manage and organize your artwork</p>
        </div>
        <button
          onClick={() => setShowUpload(true)}
          className="btn-primary"
        >
          <Upload className="w-4 h-4 mr-2" />
          Upload Drawings
        </button>
      </div>
      
      {/* Filters */}
      <div className="card mb-8">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search drawings..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>
          
          <TagInput
            availableTags={allTags}
            selectedTags={selectedTags}
            onTagsChange={setSelectedTags}
            placeholder="Filter by tags..."
          />
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md ${viewMode === 'grid' ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Upload Modal */}
      {showUpload && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-surface rounded-lg p-6 max-w-2xl w-full mx-4">
            <h2 className="text-heading mb-4">Upload Drawings</h2>
            <UploadArea onUpload={handleUpload} />
            <div className="flex justify-end mt-4">
              <button
                onClick={() => setShowUpload(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Drawings Grid/List */}
      {filteredDrawings.length > 0 ? (
        <DrawingGrid
          drawings={filteredDrawings}
          viewMode={viewMode}
          onUpdateDrawing={updateDrawing}
          onDeleteDrawing={deleteDrawing}
        />
      ) : (
        <div className="text-center py-12">
          <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No drawings found</h3>
          <p className="text-gray-600 mb-6">
            {drawings.length === 0 
              ? "Upload your first drawings to get started" 
              : "Try adjusting your search or filters"
            }
          </p>
          {drawings.length === 0 && (
            <button
              onClick={() => setShowUpload(true)}
              className="btn-primary"
            >
              <Plus className="w-4 h-4 mr-2" />
              Upload Drawings
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default LibraryPage