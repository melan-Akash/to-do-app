import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Dashboard from './pages/Dashboard'
import TodoList from './pages/TodoList'
import TodoForm from './pages/TodoForm'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/todos" element={<TodoList />} />
          <Route path="/todos/new" element={<TodoForm />} />
          <Route path="/todos/edit/:id" element={<TodoForm />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App