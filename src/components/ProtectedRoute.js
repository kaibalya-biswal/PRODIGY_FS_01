import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const ProtectedRoute = ({ children, requiredRole = null }) => {
  const { user, userProfile, loading } = useAuth()
  const location = useLocation()

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="loading">
        <div>Loading...</div>
      </div>
    )
  }

  // Redirect to login if not authenticated
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // Check role-based access if required
  if (requiredRole && userProfile) {
    const hasAccess = userProfile.role === requiredRole || userProfile.role === 'admin'
    
    if (!hasAccess) {
      return (
        <div className="container">
          <div className="dashboard-card">
            <h1>Access Denied</h1>
            <p>You don't have permission to access this page.</p>
            <p>Required role: {requiredRole}</p>
            <p>Your role: {userProfile.role}</p>
          </div>
        </div>
      )
    }
  }

  return children
}

export default ProtectedRoute
