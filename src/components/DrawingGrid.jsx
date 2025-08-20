import React, { useState } from 'react'
import { MoreHorizontal, Edit2, Trash2, Image } from 'lucide-react'
import TagInput from './TagInput'

const DrawingGrid = ({ drawings, viewMode = 'grid', onUpdateDrawing, onDeleteDrawing }) => {
  const [editingDrawing, setEditingDrawing] = useState(null)
  
  const handleEditTags = (drawing) => {
    setEditingDrawing(drawing)
  }
  
  const handleSaveTags = (drawingId, newTags) => {
    onUpdateDrawing(drawingId, { tags: newTags })
    setEditingDrawing(null)
  }
  
  if (viewMode === 'list') {
    return (
      <div className="space-y-4">
        {drawings.map((drawing) => (
          <div key={drawing.drawingId} className="card">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-md overflow-hidden bg-gray-100 flex-shrink-0">
                <img
                  src={drawing.storageURL}
                  alt={drawing.fileName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">{drawing.fileName}</h3>
                <div className="flex flex-wrap gap-1 mt-1">
                  {drawing.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleEditTags(drawing)}
                  className="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onDeleteDrawing(drawing.drawingId)}
                  className="p-2 text-gray-400 hover:text-red-500 rounded-md hover:bg-gray-100"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }
  
  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {drawings.map((drawing) => (
          <div key={drawing.drawingId} className="group">
            <div className="relative bg-surface rounded-lg shadow-card overflow-hidden">
              <div className="aspect-square bg-gray-100 relative">
                <img
                  src={drawing.storageURL}
                  alt={drawing.fileName}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors">
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="flex space-x-1">
                      <button
                        onClick={() => handleEditTags(drawing)}
                        className="p-2 bg-surface rounded-md shadow-sm hover:bg-gray-50"
                      >
                        <Edit2 className="w-4 h-4 text-gray-600" />
                      </button>
                      <button
                        onClick={() => onDeleteDrawing(drawing.drawingId)}
                        className="p-2 bg-surface rounded-md shadow-sm hover:bg-red-50 text-red-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-medium text-gray-900 truncate">{drawing.fileName}</h3>
                <div className="flex flex-wrap gap-1 mt-2">
                  {drawing.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                  {drawing.tags.length > 2 && (
                    <span className="text-xs text-gray-500">+{drawing.tags.length - 2}</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Edit Tags Modal */}
      {editingDrawing && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-surface rounded-lg p-6 max-w-md w-full mx-4">
            <h2 className="text-heading mb-4">Edit Tags</h2>
            <div className="mb-4">
              <h3 className="font-medium text-gray-900 mb-2">{editingDrawing.fileName}</h3>
              <div className="w-full h-32 rounded-md overflow-hidden bg-gray-100">
                <img
                  src={editingDrawing.storageURL}
                  alt={editingDrawing.fileName}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <TagInput
              availableTags={['character', 'background', 'animation', 'concept', 'landscape', 'portrait']}
              selectedTags={editingDrawing.tags}
              onTagsChange={(newTags) => handleSaveTags(editingDrawing.drawingId, newTags)}
              placeholder="Add tags..."
            />
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setEditingDrawing(null)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={() => setEditingDrawing(null)}
                className="btn-primary"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default DrawingGrid