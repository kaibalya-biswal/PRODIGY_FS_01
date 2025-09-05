import React from 'react'
import { useAuth } from '../contexts/AuthContext'

const Dashboard = () => {
  const { user, userProfile } = useAuth()

  return (
    <div className="container">
      <div className="main-content">
        <div className="dashboard-card">
          <h1 className="dashboard-title">Welcome to your Dashboard</h1>
          <p>Hello, {userProfile?.full_name || user?.email}!</p>
          
          <div style={{ marginTop: '20px' }}>
            <h3>Your Information:</h3>
            <ul style={{ marginTop: '10px', paddingLeft: '20px' }}>
              <li><strong>Email:</strong> {user?.email}</li>
              <li><strong>Full Name:</strong> {userProfile?.full_name || 'Not set'}</li>
              <li><strong>Role:</strong> 
                <span className={`role-badge role-${userProfile?.role || 'user'}`}>
                  {userProfile?.role || 'user'}
                </span>
              </li>
              <li><strong>Account Created:</strong> {new Date(user?.created_at).toLocaleDateString()}</li>
              <li><strong>Last Sign In:</strong> {user?.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleDateString() : 'N/A'}</li>
            </ul>
          </div>

          <div style={{ marginTop: '30px' }}>
            <h3>Quick Actions:</h3>
            <div style={{ display: 'flex', gap: '15px', marginTop: '15px', flexWrap: 'wrap' }}>
              <button className="btn btn-primary" style={{ flex: '1', minWidth: '150px' }}>
                Update Profile
              </button>
              <button className="btn btn-secondary" style={{ flex: '1', minWidth: '150px' }}>
                Change Password
              </button>
              {userProfile?.role === 'admin' && (
                <button className="btn btn-secondary" style={{ flex: '1', minWidth: '150px' }}>
                  Admin Panel
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <h2>Security Information</h2>
          <div style={{ marginTop: '15px' }}>
            <p><strong>Email Verified:</strong> {user?.email_confirmed_at ? 'Yes' : 'No'}</p>
            <p><strong>Two-Factor Authentication:</strong> Not enabled</p>
            <p><strong>Session Status:</strong> Active</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
