import React from 'react'
import { DndContext, closestCenter } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Image } from 'lucide-react'

const SortableItem = ({ drawing, variant }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: drawing.drawingId })
  
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }
  
  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center space-x-3 p-3 bg-gray-50 rounded-md border border-gray-200"
    >
      <div
        {...attributes}
        {...listeners}
        className="text-gray-400 hover:text-gray-600 cursor-grab active:cursor-grabbing"
      >
        <GripVertical className="w-4 h-4" />
      </div>
      
      <div className="w-12 h-12 rounded-md overflow-hidden bg-gray-100 flex-shrink-0">
        <img
          src={drawing.storageURL}
          alt={drawing.fileName}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-gray-900 truncate">{drawing.fileName}</h4>
        <div className="flex flex-wrap gap-1 mt-1">
          {drawing.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="bg-primary/10 text-primary px-2 py-1 rounded text-xs"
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
  )
}

const SortableList = ({ items, onReorder, variant = 'drawings' }) => {
  const handleDragEnd = (event) => {
    const { active, over } = event
    
    if (active.id !== over?.id) {
      const oldIndex = items.findIndex(item => item.drawingId === active.id)
      const newIndex = items.findIndex(item => item.drawingId === over.id)
      
      const newOrder = arrayMove(items, oldIndex, newIndex).map(item => item.drawingId)
      onReorder(newOrder)
    }
  }
  
  if (items.length === 0) {
    return (
      <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
        <Image className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-600">No drawings in this project yet</p>
        <p className="text-sm text-gray-500 mt-1">Add drawings from your library to get started</p>
      </div>
    )
  }
  
  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={items.map(item => item.drawingId)} strategy={verticalListSortingStrategy}>
        <div className="space-y-3">
          {items.map((drawing) => (
            <SortableItem
              key={drawing.drawingId}
              drawing={drawing}
              variant={variant}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  )
}

export default SortableList