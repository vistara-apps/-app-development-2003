import React, { useCallback, useState } from 'react'
import { Upload, File, X } from 'lucide-react'

const UploadArea = ({ onUpload, variant = 'default' }) => {
  const [dragActive, setDragActive] = useState(false)
  const [files, setFiles] = useState([])
  
  const handleDrag = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }, [])
  
  const handleDrop = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    const droppedFiles = Array.from(e.dataTransfer.files).filter(file =>
      file.type.startsWith('image/')
    )
    setFiles(droppedFiles)
  }, [])
  
  const handleFileSelect = useCallback((e) => {
    const selectedFiles = Array.from(e.target.files).filter(file =>
      file.type.startsWith('image/')
    )
    setFiles(selectedFiles)
  }, [])
  
  const handleUpload = () => {
    if (files.length > 0) {
      onUpload(files)
      setFiles([])
    }
  }
  
  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index))
  }
  
  return (
    <div className="space-y-4">
      {/* Upload Area */}
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          dragActive
            ? 'border-primary bg-primary/5'
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Drop your drawings here
        </h3>
        <p className="text-gray-600 mb-4">
          Or click to browse files (PNG, JPG, GIF)
        </p>
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
          id="file-upload"
        />
        <label
          htmlFor="file-upload"
          className="btn-primary cursor-pointer inline-flex items-center"
        >
          Choose Files
        </label>
      </div>
      
      {/* File List */}
      {files.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-medium text-gray-900">Selected Files ({files.length})</h4>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {files.map((file, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <div className="flex items-center space-x-3">
                  <File className="w-4 h-4 text-gray-400" />
                  <span className="text-sm font-medium text-gray-900">{file.name}</span>
                  <span className="text-xs text-gray-500">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </span>
                </div>
                <button
                  onClick={() => removeFile(index)}
                  className="text-gray-400 hover:text-red-500"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={handleUpload}
            className="btn-primary w-full"
          >
            Upload {files.length} File{files.length > 1 ? 's' : ''}
          </button>
        </div>
      )}
    </div>
  )
}

export default UploadArea