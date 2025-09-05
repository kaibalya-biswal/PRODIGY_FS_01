import React from 'react'

const SetupGuide = () => {
  return (
    <div className="container">
      <div className="main-content">
        <div className="dashboard-card" style={{ textAlign: 'center', padding: '40px' }}>
          <h1 style={{ color: '#e74c3c', marginBottom: '20px' }}>⚠️ Supabase Configuration Required</h1>
          
          <div style={{ textAlign: 'left', maxWidth: '800px', margin: '0 auto' }}>
            <p style={{ fontSize: '18px', marginBottom: '30px', color: '#6c757d' }}>
              To use this authentication system, you need to configure Supabase. Follow these steps:
            </p>

            <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
              <h3 style={{ color: '#333', marginBottom: '15px' }}>Step 1: Create a Supabase Project</h3>
              <ol style={{ paddingLeft: '20px', lineHeight: '1.6' }}>
                <li>Go to <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" style={{ color: '#667eea' }}>supabase.com</a></li>
                <li>Sign up or log in to your account</li>
                <li>Click "New Project"</li>
                <li>Choose your organization and enter a project name</li>
                <li>Set a database password (save this securely)</li>
                <li>Choose a region close to your users</li>
                <li>Click "Create new project"</li>
              </ol>
            </div>

            <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
              <h3 style={{ color: '#333', marginBottom: '15px' }}>Step 2: Get Your Project Credentials</h3>
              <ol style={{ paddingLeft: '20px', lineHeight: '1.6' }}>
                <li>In your Supabase dashboard, go to <strong>Settings</strong> → <strong>API</strong></li>
                <li>Copy the <strong>Project URL</strong></li>
                <li>Copy the <strong>anon public</strong> key</li>
              </ol>
            </div>

            <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
              <h3 style={{ color: '#333', marginBottom: '15px' }}>Step 3: Create Environment File</h3>
              <p style={{ marginBottom: '10px' }}>Create a <code>.env</code> file in your project root with:</p>
              <pre style={{ 
                background: '#2d3748', 
                color: '#e2e8f0', 
                padding: '15px', 
                borderRadius: '5px', 
                overflow: 'auto',
                fontSize: '14px'
              }}>
{`REACT_APP_SUPABASE_URL=https://your-project-id.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your-anon-key-here`}
              </pre>
            </div>

            <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
              <h3 style={{ color: '#333', marginBottom: '15px' }}>Step 4: Set Up Database</h3>
              <p style={{ marginBottom: '10px' }}>In your Supabase dashboard, go to <strong>SQL Editor</strong> and run:</p>
              <pre style={{ 
                background: '#2d3748', 
                color: '#e2e8f0', 
                padding: '15px', 
                borderRadius: '5px', 
                overflow: 'auto',
                fontSize: '12px'
              }}>
{`-- Create profiles table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  full_name TEXT,
  role TEXT DEFAULT 'user',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (id)
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Create function to handle new user registration
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name', COALESCE(NEW.raw_user_meta_data->>'role', 'user'));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for new user registration
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();`}
              </pre>
            </div>

            <div style={{ background: '#d4edda', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
              <h3 style={{ color: '#155724', marginBottom: '15px' }}>Step 5: Restart Development Server</h3>
              <p style={{ color: '#155724', margin: 0 }}>
                After creating the <code>.env</code> file, restart your development server:
              </p>
              <pre style={{ 
                background: '#2d3748', 
                color: '#e2e8f0', 
                padding: '10px', 
                borderRadius: '5px', 
                marginTop: '10px',
                fontSize: '14px'
              }}>
{`npm start`}
              </pre>
            </div>

            <div style={{ textAlign: 'center', marginTop: '30px' }}>
              <button 
                onClick={() => window.location.reload()} 
                className="btn btn-primary"
                style={{ minWidth: '200px' }}
              >
                Reload Page
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SetupGuide
