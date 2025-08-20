import React, { useState } from 'react'
import { X, Plus } from 'lucide-react'

const TagInput = ({ availableTags = [], selectedTags = [], onTagsChange, placeholder = "Add tags..." }) => {
  const [inputValue, setInputValue] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  
  const filteredSuggestions = availableTags.filter(tag =>
    tag.toLowerCase().includes(inputValue.toLowerCase()) &&
    !selectedTags.includes(tag)
  )
  
  const addTag = (tag) => {
    if (!selectedTags.includes(tag)) {
      onTagsChange([...selectedTags, tag])
    }
    setInputValue('')
    setShowSuggestions(false)
  }
  
  const removeTag = (tagToRemove) => {
    onTagsChange(selectedTags.filter(tag => tag !== tagToRemove))
  }
  
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      e.preventDefault()
      addTag(inputValue.trim())
    } else if (e.key === 'Backspace' && !inputValue && selectedTags.length > 0) {
      removeTag(selectedTags[selectedTags.length - 1])
    }
  }
  
  return (
    <div className="relative">
      <div className="flex flex-wrap items-center gap-2 p-2 border border-gray-300 rounded-md focus-within:ring-2 focus-within:ring-primary focus-within:border-transparent">
        {selectedTags.map((tag) => (
          <span
            key={tag}
            className="flex items-center space-x-1 bg-primary/10 text-primary px-2 py-1 rounded text-sm"
          >
            <span>{tag}</span>
            <button
              onClick={() => removeTag(tag)}
              className="text-primary/60 hover:text-primary"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          onKeyDown={handleKeyDown}
          placeholder={selectedTags.length === 0 ? placeholder : ''}
          className="flex-1 min-w-32 border-none outline-none bg-transparent"
        />
      </div>
      
      {showSuggestions && (filteredSuggestions.length > 0 || inputValue.trim()) && (
        <div className="absolute z-10 w-full mt-1 bg-surface border border-gray-200 rounded-md shadow-lg">
          {filteredSuggestions.map((tag) => (
            <button
              key={tag}
              onClick={() => addTag(tag)}
              className="w-full text-left px-3 py-2 hover:bg-gray-50 first:rounded-t-md last:rounded-b-md"
            >
              {tag}
            </button>
          ))}
          {inputValue.trim() && !availableTags.includes(inputValue.trim()) && (
            <button
              onClick={() => addTag(inputValue.trim())}
              className="w-full text-left px-3 py-2 hover:bg-gray-50 border-t border-gray-200 text-primary"
            >
              <Plus className="w-4 h-4 inline mr-2" />
              Add "{inputValue.trim()}"
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default TagInput