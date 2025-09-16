import React, { useState } from 'react'
import { X, Plus, Folder, Search, Calendar } from 'lucide-react'
import { useProjects } from '../context/ProjectContext'

const ProjectSidebar = ({ isOpen, onClose }) => {
  const { projects, currentProject, setCurrentProject, createProject } = useProjects()
  const [newProjectName, setNewProjectName] = useState('')
  const [showNewProject, setShowNewProject] = useState(false)

  const handleCreateProject = (e) => {
    e.preventDefault()
    if (newProjectName.trim()) {
      createProject(newProjectName.trim())
      setNewProjectName('')
      setShowNewProject(false)
    }
  }

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-80 bg-surface border-r border-gray-200
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="font-semibold">Projects</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-md lg:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search */}
          <div className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search projects..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
          </div>

          {/* New Project Button */}
          <div className="px-4 pb-4">
            {!showNewProject ? (
              <button
                onClick={() => setShowNewProject(true)}
                className="w-full flex items-center space-x-2 p-3 border-2 border-dashed border-gray-300 rounded-md hover:border-primary hover:text-primary transition-colors"
              >
                <Plus className="w-5 h-5" />
                <span>New Project</span>
              </button>
            ) : (
              <form onSubmit={handleCreateProject} className="space-y-2">
                <input
                  type="text"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  placeholder="Project name..."
                  className="w-full px-3 py-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  autoFocus
                />
                <div className="flex space-x-2">
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors text-sm"
                  >
                    Create
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowNewProject(false)
                      setNewProjectName('')
                    }}
                    className="flex-1 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Projects List */}
          <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2">
            {projects.map((project) => (
              <button
                key={project.id}
                onClick={() => {
                  setCurrentProject(project)
                  onClose()
                }}
                className={`w-full text-left p-3 rounded-md transition-colors ${
                  currentProject?.id === project.id
                    ? 'bg-primary text-white'
                    : 'hover:bg-gray-100'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <Folder className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{project.name}</p>
                    <div className="flex items-center space-x-1 mt-1 text-sm opacity-70">
                      <Calendar className="w-3 h-3" />
                      <span>{new Date(project.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-sm opacity-70 mt-1">
                      {project.generations?.length || 0} images
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default ProjectSidebar