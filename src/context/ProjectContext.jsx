import React, { createContext, useContext, useState } from 'react'

const ProjectContext = createContext()

export const useProjects = () => {
  const context = useContext(ProjectContext)
  if (!context) {
    throw new Error('useProjects must be used within a ProjectProvider')
  }
  return context
}

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([
    {
      id: '1',
      name: 'Sample Project',
      createdAt: new Date().toISOString(),
      generations: []
    }
  ])
  const [currentProject, setCurrentProject] = useState(projects[0])
  const [generations, setGenerations] = useState([])

  const createProject = (name) => {
    const newProject = {
      id: Date.now().toString(),
      name,
      createdAt: new Date().toISOString(),
      generations: []
    }
    setProjects(prev => [newProject, ...prev])
    setCurrentProject(newProject)
    setGenerations([])
  }

  const addGeneration = (generation) => {
    const newGeneration = {
      id: Date.now().toString(),
      ...generation,
      createdAt: new Date().toISOString()
    }
    setGenerations(prev => [newGeneration, ...prev])
    
    // Update project
    setProjects(prev => prev.map(p => 
      p.id === currentProject.id 
        ? { ...p, generations: [newGeneration, ...p.generations] }
        : p
    ))
  }

  const value = {
    projects,
    currentProject,
    generations,
    setCurrentProject,
    createProject,
    addGeneration,
    setGenerations
  }

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  )
}