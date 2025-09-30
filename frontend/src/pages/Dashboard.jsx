import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { todoAPI } from '../services/api'
import { 
  CheckCircleIcon, 
  ClockIcon, 
  ExclamationTriangleIcon,
  PlusIcon,
  ListBulletIcon
} from '@heroicons/react/24/outline'

const Dashboard = () => {
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
    highPriority: 0,
    recentTodos: []
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const [allRes, completedRes, pendingRes, highPriorityRes] = await Promise.all([
        todoAPI.getAll(),
        todoAPI.getAll({ completed: 'true' }),
        todoAPI.getAll({ completed: 'false' }),
        todoAPI.getAll({ priority: 'high' })
      ])

      const recentTodos = allRes.data.slice(0, 5)

      setStats({
        total: allRes.data.length,
        completed: completedRes.data.length,
        pending: pendingRes.data.length,
        highPriority: highPriorityRes.data.length,
        recentTodos
      })
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Task Dashboard</h1>
        <p className="text-lg text-gray-600">Manage your tasks efficiently</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card">
          <div className="card-body text-center">
            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 rounded-full bg-blue-100">
              <ListBulletIcon className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{stats.total}</h3>
            <p className="text-gray-600">Total Tasks</p>
          </div>
        </div>

        <div className="card">
          <div className="card-body text-center">
            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 rounded-full bg-green-100">
              <CheckCircleIcon className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{stats.completed}</h3>
            <p className="text-gray-600">Completed</p>
          </div>
        </div>

        <div className="card">
          <div className="card-body text-center">
            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 rounded-full bg-yellow-100">
              <ClockIcon className="h-6 w-6 text-yellow-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{stats.pending}</h3>
            <p className="text-gray-600">Pending</p>
          </div>
        </div>

        <div className="card">
          <div className="card-body text-center">
            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 rounded-full bg-red-100">
              <ExclamationTriangleIcon className="h-6 w-6 text-red-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{stats.highPriority}</h3>
            <p className="text-gray-600">High Priority</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Link to="/todos/new" className="card hover:shadow-lg transition-shadow cursor-pointer">
          <div className="card-body text-center">
            <PlusIcon className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Add New Task</h3>
            <p className="text-gray-600">Create a new todo item</p>
          </div>
        </Link>

        <Link to="/todos" className="card hover:shadow-lg transition-shadow cursor-pointer">
          <div className="card-body text-center">
            <ListBulletIcon className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">View All Tasks</h3>
            <p className="text-gray-600">See all your todos</p>
          </div>
        </Link>
      </div>

      {/* Recent Tasks */}
      <div className="card">
        <div className="card-header">
          <h2 className="text-xl font-semibold text-gray-900">Recent Tasks</h2>
        </div>
        <div className="card-body">
          <div className="space-y-4">
            {stats.recentTodos.map((todo) => (
              <div key={todo._id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full ${
                    todo.completed ? 'bg-green-500' : 'bg-gray-300'
                  }`} />
                  <div>
                    <h3 className={`font-medium ${
                      todo.completed ? 'text-gray-500 line-through' : 'text-gray-900'
                    }`}>
                      {todo.title}
                    </h3>
                    {todo.description && (
                      <p className="text-sm text-gray-600">{todo.description}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <span className={`badge ${getPriorityColor(todo.priority)}`}>
                    {todo.priority}
                  </span>
                  {todo.dueDate && (
                    <span className="text-sm text-gray-500">
                      {new Date(todo.dueDate).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
            ))}
            {stats.recentTodos.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                No tasks yet. Create your first task!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard