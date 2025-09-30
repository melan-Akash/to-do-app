import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { todoAPI } from '../services/api'
import { 
  PlusIcon, 
  PencilIcon, 
  TrashIcon, 
  CheckCircleIcon,
  ClockIcon,
  FunnelIcon,
  XMarkIcon
} from '@heroicons/react/24/outline'

const TodoList = () => {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    completed: '',
    priority: '',
    category: ''
  })
  const [sortBy, setSortBy] = useState('createdAt')

  useEffect(() => {
    fetchTodos()
  }, [filters, sortBy])

  const fetchTodos = async () => {
    try {
      setLoading(true)
      const params = {}
      if (filters.completed) params.completed = filters.completed
      if (filters.priority) params.priority = filters.priority
      if (filters.category) params.category = filters.category
      if (sortBy) params.sortBy = sortBy

      const response = await todoAPI.getAll(params)
      setTodos(response.data)
    } catch (error) {
      console.error('Error fetching todos:', error)
    } finally {
      setLoading(false)
    }
  }

  const deleteTodo = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await todoAPI.delete(id)
        fetchTodos()
      } catch (error) {
        console.error('Error deleting todo:', error)
      }
    }
  }

  const toggleTodo = async (id) => {
    try {
      await todoAPI.toggle(id)
      fetchTodos()
    } catch (error) {
      console.error('Error toggling todo:', error)
    }
  }

  const clearFilters = () => {
    setFilters({
      completed: '',
      priority: '',
      category: ''
    })
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (completed) => {
    return completed ? (
      <CheckCircleIcon className="h-5 w-5 text-green-500" />
    ) : (
      <ClockIcon className="h-5 w-5 text-yellow-500" />
    )
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">All Tasks</h1>
          <p className="mt-2 text-gray-600">Manage your todo list</p>
        </div>
        <Link
          to="/todos/new"
          className="btn btn-primary flex items-center"
        >
          <PlusIcon className="h-5 w-5 mr-2" />
          Add Task
        </Link>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="card-body">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <FunnelIcon className="h-5 w-5 mr-2" />
              Filters & Sort
            </h3>
            <button
              onClick={clearFilters}
              className="btn btn-secondary flex items-center"
            >
              <XMarkIcon className="h-4 w-4 mr-1" />
              Clear
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <div>
              <label className="form-label">Status</label>
              <select
                value={filters.completed}
                onChange={(e) => setFilters(prev => ({ ...prev, completed: e.target.value }))}
                className="form-input"
              >
                <option value="">All</option>
                <option value="false">Pending</option>
                <option value="true">Completed</option>
              </select>
            </div>

            <div>
              <label className="form-label">Priority</label>
              <select
                value={filters.priority}
                onChange={(e) => setFilters(prev => ({ ...prev, priority: e.target.value }))}
                className="form-input"
              >
                <option value="">All</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div>
              <label className="form-label">Category</label>
              <input
                type="text"
                value={filters.category}
                onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
                className="form-input"
                placeholder="Filter by category"
              />
            </div>

            <div>
              <label className="form-label">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="form-input"
              >
                <option value="createdAt">Newest First</option>
                <option value="dueDate">Due Date</option>
                <option value="priority">Priority</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Todo List */}
      <div className="card">
        <div className="card-body">
          <div className="space-y-4">
            {todos.map((todo) => (
              <div key={todo._id} className="flex items-center justify-between p-6 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-4 flex-1">
                  <button
                    onClick={() => toggleTodo(todo._id)}
                    className="flex-shrink-0"
                  >
                    {getStatusIcon(todo.completed)}
                  </button>

                  <div className="flex-1">
                    <h3 className={`text-lg font-medium ${
                      todo.completed ? 'text-gray-500 line-through' : 'text-gray-900'
                    }`}>
                      {todo.title}
                    </h3>
                    {todo.description && (
                      <p className="text-gray-600 mt-1">{todo.description}</p>
                    )}
                    <div className="flex items-center space-x-4 mt-2">
                      <span className={`badge ${getPriorityColor(todo.priority)}`}>
                        {todo.priority} priority
                      </span>
                      {todo.category && (
                        <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                          {todo.category}
                        </span>
                      )}
                      {todo.dueDate && (
                        <span className="text-sm text-gray-500">
                          Due: {new Date(todo.dueDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    {todo.tags && todo.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {todo.tags.map((tag, index) => (
                          <span key={index} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Link
                    to={`/todos/edit/${todo._id}`}
                    className="btn btn-warning flex items-center"
                  >
                    <PencilIcon className="h-4 w-4 mr-1" />
                    Edit
                  </Link>
                  <button
                    onClick={() => deleteTodo(todo._id)}
                    className="btn btn-danger flex items-center"
                  >
                    <TrashIcon className="h-4 w-4 mr-1" />
                    Delete
                  </button>
                </div>
              </div>
            ))}

            {todos.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <ClockIcon className="h-16 w-16 mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks found</h3>
                <p className="text-gray-600 mb-4">Get started by creating your first task!</p>
                <Link to="/todos/new" className="btn btn-primary">
                  <PlusIcon className="h-5 w-5 mr-2" />
                  Create Your First Task
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TodoList