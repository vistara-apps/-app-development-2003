import React, { useState, useEffect } from 'react'
import { Play, Pause, RotateCcw } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const AnimationPreview = ({ drawings, settings }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentFrame, setCurrentFrame] = useState(0)
  
  const animationTemplates = {
    slideIn: {
      initial: { x: 100, opacity: 0 },
      animate: { x: 0, opacity: 1 },
      exit: { x: -100, opacity: 0 }
    },
    fadeIn: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 }
    },
    bounce: {
      initial: { scale: 0, opacity: 0 },
      animate: { scale: 1, opacity: 1 },
      exit: { scale: 0, opacity: 0 }
    },
    zoom: {
      initial: { scale: 0.5, opacity: 0 },
      animate: { scale: 1, opacity: 1 },
      exit: { scale: 1.5, opacity: 0 }
    }
  }
  
  const template = animationTemplates[settings.template] || animationTemplates.fadeIn
  const frameDuration = settings.duration / drawings.length
  
  useEffect(() => {
    let interval
    if (isPlaying && drawings.length > 0) {
      interval = setInterval(() => {
        setCurrentFrame((prev) => {
          const next = prev + 1
          if (next >= drawings.length) {
            if (settings.loop) {
              return 0
            } else {
              setIsPlaying(false)
              return prev
            }
          }
          return next
        })
      }, frameDuration)
    }
    return () => clearInterval(interval)
  }, [isPlaying, drawings.length, frameDuration, settings.loop])
  
  const handlePlay = () => setIsPlaying(!isPlaying)
  const handleRestart = () => {
    setCurrentFrame(0)
    setIsPlaying(true)
  }
  
  const aspectRatioClass = {
    square: 'aspect-square',
    vertical: 'aspect-[9/16]',
    horizontal: 'aspect-[16/9]'
  }[settings.aspectRatio] || 'aspect-square'
  
  if (drawings.length === 0) {
    return (
      <div className={`${aspectRatioClass} bg-gray-100 rounded-lg flex items-center justify-center`}>
        <div className="text-center">
          <Play className="w-12 h-12 text-gray-400 mx-auto mb-2" />
          <p className="text-gray-600">Add drawings to preview animation</p>
        </div>
      </div>
    )
  }
  
  return (
    <div className="space-y-4">
      {/* Preview Area */}
      <div className={`${aspectRatioClass} bg-black rounded-lg overflow-hidden relative`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentFrame}
            className="absolute inset-0"
            initial={template.initial}
            animate={template.animate}
            exit={template.exit}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <img
              src={drawings[currentFrame]?.storageURL}
              alt={`Frame ${currentFrame + 1}`}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Frame Counter */}
        <div className="absolute top-4 right-4 bg-black/50 text-white px-2 py-1 rounded text-sm">
          {currentFrame + 1} / {drawings.length}
        </div>
      </div>
      
      {/* Controls */}
      <div className="flex items-center justify-center space-x-4">
        <button
          onClick={handleRestart}
          className="p-2 text-gray-600 hover:text-primary rounded-md hover:bg-gray-100"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
        
        <button
          onClick={handlePlay}
          className="btn-primary px-6 py-2"
        >
          {isPlaying ? (
            <>
              <Pause className="w-4 h-4 mr-2" />
              Pause
            </>
          ) : (
            <>
              <Play className="w-4 h-4 mr-2" />
              Play
            </>
          )}
        </button>
        
        <div className="text-sm text-gray-600">
          {settings.template} • {(settings.duration / 1000).toFixed(1)}s
        </div>
      </div>
      
      {/* Frame Scrubber */}
      <div className="space-y-2">
        <input
          type="range"
          min="0"
          max={drawings.length - 1}
          value={currentFrame}
          onChange={(e) => setCurrentFrame(parseInt(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-gray-500">
          <span>Start</span>
          <span>End</span>
        </div>
      </div>
    </div>
  )
}

export default AnimationPreview