import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const Home = () => {
  const { isAuthenticated, userProfile } = useAuth()

  return (
    <div className="container">
      <div className="main-content">
        <div className="dashboard-card" style={{ textAlign: 'center', padding: '60px 40px' }}>
          <h1 style={{ fontSize: '48px', marginBottom: '20px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Secure Authentication System
          </h1>
          <p style={{ fontSize: '20px', color: '#6c757d', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px auto' }}>
            A comprehensive user authentication system built with React and Supabase, featuring secure login, registration, and role-based access control.
          </p>

          {isAuthenticated ? (
            <div>
              <h2 style={{ marginBottom: '20px', color: '#333' }}>
                Welcome back, {userProfile?.full_name || 'User'}!
              </h2>
              <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/dashboard" className="btn btn-primary" style={{ minWidth: '150px' }}>
                  Go to Dashboard
                </Link>
                <Link to="/profile" className="btn btn-secondary" style={{ minWidth: '150px' }}>
                  View Profile
                </Link>
                {userProfile?.role === 'admin' && (
                  <Link to="/admin" className="btn btn-secondary" style={{ minWidth: '150px' }}>
                    Admin Panel
                  </Link>
                )}
              </div>
            </div>
          ) : (
            <div>
              <h2 style={{ marginBottom: '20px', color: '#333' }}>
                Get Started Today
              </h2>
              <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/register" className="btn btn-primary" style={{ minWidth: '150px' }}>
                  Create Account
                </Link>
                <Link to="/login" className="btn btn-secondary" style={{ minWidth: '150px' }}>
                  Sign In
                </Link>
              </div>
            </div>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '40px' }}>
          <div className="dashboard-card">
            <h3 style={{ color: '#667eea', marginBottom: '15px' }}>🔐 Secure Authentication</h3>
            <p style={{ color: '#6c757d', lineHeight: '1.6' }}>
              Built with industry-standard security practices including password hashing, session management, and secure token handling.
            </p>
          </div>

          <div className="dashboard-card">
            <h3 style={{ color: '#667eea', marginBottom: '15px' }}>👥 Role-Based Access</h3>
            <p style={{ color: '#6c757d', lineHeight: '1.6' }}>
              Implement role-based access control with user and admin roles, allowing different permission levels throughout the application.
            </p>
          </div>

          <div className="dashboard-card">
            <h3 style={{ color: '#667eea', marginBottom: '15px' }}>⚡ Real-time Updates</h3>
            <p style={{ color: '#6c757d', lineHeight: '1.6' }}>
              Powered by Supabase for real-time authentication state management and seamless user experience across all devices.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
