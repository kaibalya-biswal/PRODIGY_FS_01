import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'

const Profile = () => {
  const { user, userProfile, updateProfile } = useAuth()
  const [formData, setFormData] = useState({
    full_name: userProfile?.full_name || '',
    role: userProfile?.role || 'user'
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  // Check if current user is admin (only admins can change roles to admin)
  const canChangeToAdmin = userProfile?.role === 'admin'

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    setError('')

    // Additional validation: prevent non-admins from changing role to admin
    if (formData.role === 'admin' && !canChangeToAdmin) {
      setError('Only existing administrators can change roles to admin.')
      setLoading(false)
      return
    }

    try {
      const { data, error } = await updateProfile(formData)
      
      if (error) {
        setError(error.message)
      } else {
        setMessage('Profile updated successfully!')
      }
    } catch (error) {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <div className="main-content">
        <div className="dashboard-card">
          <h1 className="dashboard-title">User Profile</h1>
          
          {message && (
            <div style={{ 
              background: '#d4edda', 
              color: '#155724', 
              padding: '10px', 
              borderRadius: '5px', 
              marginBottom: '20px' 
            }}>
              {message}
            </div>
          )}

          {error && (
            <div style={{ 
              background: '#f8d7da', 
              color: '#721c24', 
              padding: '10px', 
              borderRadius: '5px', 
              marginBottom: '20px' 
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email (Read-only)</label>
              <input
                type="email"
                id="email"
                value={user?.email || ''}
                className="form-input"
                disabled
                style={{ backgroundColor: '#f8f9fa', color: '#6c757d' }}
              />
            </div>

            <div className="form-group">
              <label htmlFor="full_name" className="form-label">Full Name</label>
              <input
                type="text"
                id="full_name"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your full name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="role" className="form-label">Role</label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="form-input"
                disabled={!canChangeToAdmin && formData.role === 'admin'}
              >
                <option value="user">User</option>
                {canChangeToAdmin && <option value="admin">Admin</option>}
              </select>
              {!canChangeToAdmin && (
                <div style={{ fontSize: '12px', color: '#6c757d', marginTop: '5px' }}>
                  Admin role can only be changed by existing administrators
                </div>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Updating...' : 'Update Profile'}
            </button>
          </form>
        </div>

        <div className="dashboard-card">
          <h2>Account Information</h2>
          <div style={{ marginTop: '15px' }}>
            <p><strong>User ID:</strong> {user?.id}</p>
            <p><strong>Email Verified:</strong> {user?.email_confirmed_at ? 'Yes' : 'No'}</p>
            <p><strong>Account Created:</strong> {new Date(user?.created_at).toLocaleDateString()}</p>
            <p><strong>Last Sign In:</strong> {user?.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleDateString() : 'N/A'}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
