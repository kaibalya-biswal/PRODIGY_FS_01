# Secure User Authentication System

A comprehensive user authentication system built with React JSX and Supabase, featuring secure login, registration, and role-based access control.

## Features

- 🔐 **Secure Authentication**: Password hashing, session management, and secure token handling
- 👥 **Role-Based Access Control**: User and admin roles with different permission levels
- ⚡ **Real-time Updates**: Powered by Supabase for seamless authentication state management
- 🛡️ **Protected Routes**: Route protection based on authentication status and user roles
- 📱 **Responsive Design**: Modern, mobile-friendly UI with beautiful styling
- 🔄 **Session Management**: Automatic session refresh and persistent login state

## Tech Stack

- **Frontend**: React 18 with JSX
- **Authentication**: Supabase Auth
- **Database**: Supabase (PostgreSQL)
- **Routing**: React Router DOM
- **Styling**: Custom CSS with modern design patterns

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd secure-auth-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new project at [supabase.com](https://supabase.com)
   - Go to Settings > API to get your anon key
   - Create a `.env` file in the root directory:
     ```env
     REACT_APP_SUPABASE_ANON_KEY=your-anon-key-here
     ```
   - **Note**: The Supabase URL is already configured in the code
   - **Important**: Replace the placeholder value with your actual Supabase anon key

4. **Set up the database**
   Run the following SQL in your Supabase SQL editor to create the profiles table:
   ```sql
   -- Create profiles table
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
     FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
   ```

5. **Start the development server**
   ```bash
   npm start
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## Project Structure

```
src/
├── components/          # React components
│   ├── Login.js        # Login form component
│   ├── Register.js     # Registration form component
│   ├── Dashboard.js    # User dashboard
│   ├── Profile.js      # User profile management
│   ├── AdminPanel.js   # Admin-only panel
│   ├── Navbar.js       # Navigation component
│   ├── Home.js         # Landing page
│   └── ProtectedRoute.js # Route protection wrapper
├── contexts/           # React contexts
│   └── AuthContext.js  # Authentication state management
├── lib/               # Utility libraries
│   └── supabase.js    # Supabase client configuration
├── App.js             # Main application component
├── index.js           # Application entry point
└── index.css          # Global styles
```

## Authentication Flow

1. **Registration**: Users can create accounts with email, password, and profile information
2. **Login**: Secure authentication with email and password
3. **Session Management**: Automatic session refresh and persistent login state
4. **Role-Based Access**: Different permission levels for users and admins
5. **Protected Routes**: Automatic redirection for unauthenticated users

## Security Features

- **Password Hashing**: Supabase handles secure password hashing automatically
- **Session Management**: Secure JWT tokens with automatic refresh
- **Row Level Security**: Database-level security policies
- **Input Validation**: Client-side form validation with error handling
- **Protected Routes**: Route-level authentication and authorization

## User Roles

- **User**: Standard user with access to dashboard and profile
- **Admin**: Administrative access including user management panel

## API Endpoints

The application uses Supabase's built-in authentication endpoints:
- `supabase.auth.signUp()` - User registration
- `supabase.auth.signInWithPassword()` - User login
- `supabase.auth.signOut()` - User logout
- `supabase.auth.getUser()` - Get current user
- `supabase.auth.onAuthStateChange()` - Listen for auth state changes

## Customization

### Adding New Roles
1. Update the role options in `Register.js` and `Profile.js`
2. Add role-specific styling in `index.css`
3. Update the `hasRole` function in `AuthContext.js`
4. Create new protected routes with specific role requirements

### Styling
The application uses custom CSS with modern design patterns. Key styling classes:
- `.auth-container` - Authentication page layout
- `.auth-card` - Card component for forms
- `.dashboard-card` - Dashboard content cards
- `.btn` - Button components with variants
- `.form-input` - Form input styling

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel/Netlify
1. Connect your repository to Vercel or Netlify
2. Set environment variables in the deployment platform
3. Deploy automatically on push to main branch

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.
