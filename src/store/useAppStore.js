import { create } from 'zustand'

const useAppStore = create((set, get) => ({
  // User state
  user: {
    userId: 'user-1',
    email: 'creator@example.com',
    subscriptionTier: 'free', // free, pro, creator
    createdAt: new Date().toISOString(),
  },
  
  // Drawings state
  drawings: [
    {
      drawingId: 'drawing-1',
      userId: 'user-1',
      fileName: 'sketch-1.png',
      tags: ['character', 'concept'],
      storageURL: '/api/placeholder/300/300',
      createdAt: new Date().toISOString(),
    },
    {
      drawingId: 'drawing-2',
      userId: 'user-1',
      fileName: 'background-1.jpg',
      tags: ['background', 'landscape'],
      storageURL: '/api/placeholder/400/300',
      createdAt: new Date().toISOString(),
    },
    {
      drawingId: 'drawing-3',
      userId: 'user-1',
      fileName: 'animation-frame-1.png',
      tags: ['animation', 'character'],
      storageURL: '/api/placeholder/350/350',
      createdAt: new Date().toISOString(),
    },
  ],
  
  // Projects state
  projects: [
    {
      projectId: 'project-1',
      userId: 'user-1',
      projectName: 'Character Animation',
      drawingOrder: ['drawing-1', 'drawing-3'],
      animationSettings: {
        template: 'slideIn',
        duration: 2000,
        loop: true,
        aspectRatio: 'square', // square, vertical, horizontal
      },
      createdAt: new Date().toISOString(),
    },
  ],
  
  // Actions
  addDrawing: (drawing) => set((state) => ({
    drawings: [...state.drawings, { ...drawing, drawingId: `drawing-${Date.now()}`, createdAt: new Date().toISOString() }]
  })),
  
  updateDrawing: (drawingId, updates) => set((state) => ({
    drawings: state.drawings.map(drawing => 
      drawing.drawingId === drawingId ? { ...drawing, ...updates } : drawing
    )
  })),
  
  deleteDrawing: (drawingId) => set((state) => ({
    drawings: state.drawings.filter(drawing => drawing.drawingId !== drawingId)
  })),
  
  createProject: (project) => set((state) => ({
    projects: [...state.projects, { ...project, projectId: `project-${Date.now()}`, createdAt: new Date().toISOString() }]
  })),
  
  updateProject: (projectId, updates) => set((state) => ({
    projects: state.projects.map(project => 
      project.projectId === projectId ? { ...project, ...updates } : project
    )
  })),
  
  deleteProject: (projectId) => set((state) => ({
    projects: state.projects.filter(project => project.projectId !== projectId)
  })),
  
  // Helper getters
  getDrawingsByIds: (drawingIds) => {
    const { drawings } = get()
    return drawingIds.map(id => drawings.find(drawing => drawing.drawingId === id)).filter(Boolean)
  },
  
  getProjectById: (projectId) => {
    const { projects } = get()
    return projects.find(project => project.projectId === projectId)
  },
}))

export default useAppStore