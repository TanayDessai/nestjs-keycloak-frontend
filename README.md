# NestJS Keycloak Frontend

A modern React TypeScript frontend application for user authentication and profile management, integrated with NestJS backend and Keycloak.

## Features

- 🎨 **Modern UI** - Beautiful gradient design with smooth animations
- 🔐 **User Registration** - Self-service signup functionality
- 🔑 **User Login** - Secure authentication with JWT tokens
- 👤 **User Profile** - View personal information and account details
- 🛡️ **Protected Routes** - Automatic redirection for unauthenticated users
- 📱 **Responsive Design** - Works seamlessly on all devices

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running on `http://localhost:3000`

## Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure API URL** (if different from default)
   
   Edit `src/services/api.ts` and update `API_BASE_URL`:
   ```typescript
   const API_BASE_URL = 'http://localhost:3000/api';
   ```

## Running the Application

### Development Mode

```bash
npm start
```

The application will start on `http://localhost:3001` (or next available port)

### Production Build

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Application Structure

```
src/
├── components/
│   └── ProtectedRoute.tsx      # Route guard for authenticated pages
├── context/
│   └── AuthContext.tsx          # Authentication state management
├── pages/
│   ├── Home.tsx                 # Landing page
│   ├── Home.css
│   ├── Signup.tsx               # User registration page
│   ├── Login.tsx                # User login page
│   ├── Profile.tsx              # User profile page
│   ├── Profile.css
│   └── Auth.css                 # Shared auth page styles
├── services/
│   └── api.ts                   # API client and endpoints
├── App.tsx                      # Main app with routing
└── index.tsx                    # Application entry point
```

## User Flow

### 1. Landing Page (`/`)
- Welcome page with feature highlights
- Links to signup and login

### 2. Signup (`/signup`)
- User registration form
- Fields: First Name, Last Name, Username, Email, Password
- Creates account in both Keycloak and PostgreSQL
- Redirects to login after successful registration

### 3. Login (`/login`)
- Authentication form
- Fields: Username, Password
- Receives JWT tokens from Keycloak
- Redirects to profile page after successful login

### 4. Profile (`/profile`) - Protected
- Displays user information:
  - Full name with avatar
  - Email address
  - Username
  - User roles
  - Account status
  - Member since date
- Logout button

## API Integration

The frontend communicates with the backend through these endpoints:

### Public Endpoints
- `POST /api/users/register` - User registration
- `POST /api/auth/login` - User login

### Protected Endpoints
- `GET /api/users/profile` - Get user profile
- `POST /api/auth/logout` - User logout

## Authentication Flow

1. **Registration**
   - User fills signup form
   - POST request to `/api/users/register`
   - Account created in Keycloak and PostgreSQL
   - User redirected to login

2. **Login**
   - User enters credentials
   - POST request to `/api/auth/login`
   - Receives `access_token` and `refresh_token`
   - Tokens stored in localStorage
   - User data stored in AuthContext
   - Redirected to profile page

3. **Protected Routes**
   - ProtectedRoute component checks authentication
   - If not authenticated, redirects to login
   - If authenticated, renders requested page

4. **Logout**
   - POST request to `/api/auth/logout` with refresh token
   - Tokens removed from localStorage
   - User state cleared from AuthContext
   - Redirected to login page

## State Management

The application uses React Context API for state management:

- **AuthContext** provides:
  - `user`: Current user object
  - `isAuthenticated`: Authentication status
  - `isLoading`: Loading state
  - `login()`: Login function
  - `logout()`: Logout function
  - `refreshProfile()`: Refresh user data

## Styling

The application uses custom CSS with:
- Gradient backgrounds
- Smooth animations
- Responsive design
- Modern card-based layouts
- Hover effects and transitions

### Color Scheme
- Primary: Purple gradient (#667eea to #764ba2)
- Success: Green (#c6f6d5)
- Error: Red (#fed7d7)
- Text: Dark gray (#1a202c)

## Error Handling

- Form validation with HTML5 and custom messages
- API error display in user-friendly format
- Automatic token expiration handling
- Network error recovery

## Security Features

- JWT token-based authentication
- Automatic token refresh on API calls
- Protected routes with authentication guards
- Secure token storage in localStorage
- Automatic logout on token expiration

## Development Tips

### Adding New Pages

1. Create component in `src/pages/`
2. Add route in `App.tsx`
3. Use `ProtectedRoute` wrapper if authentication required

### API Calls

Use the `authAPI` object from `src/services/api.ts`:

```typescript
import { authAPI } from '../services/api';

// Example
const response = await authAPI.getProfile();
```

### Accessing Auth State

Use the `useAuth` hook:

```typescript
import { useAuth } from '../context/AuthContext';

const { user, isAuthenticated, login, logout } = useAuth();
```

## Testing the Application

### Complete User Journey

1. **Start the application**
   ```bash
   npm start
   ```

2. **Visit** `http://localhost:3001`

3. **Sign up**
   - Click "Get Started" or "Sign up here"
   - Fill in all fields
   - Submit form
   - Should see success message

4. **Login**
   - Enter username and password
   - Click "Login"
   - Should redirect to profile

5. **View Profile**
   - See your personal information
   - All fields should be populated

6. **Logout**
   - Click "Logout" button
   - Should redirect to login page

## Troubleshooting

### "Network Error" or "Failed to fetch"
- Ensure backend is running on `http://localhost:3000`
- Check CORS is enabled on backend
- Verify API_BASE_URL in `src/services/api.ts`

### "Registration failed"
- Check if username/email already exists
- Ensure password is at least 6 characters
- Verify backend and Keycloak are running

### "Login failed"
- Verify credentials are correct
- Ensure user exists in database
- Check backend logs for errors

### Profile page shows "Loading..."
- Check if token is valid
- Verify `/api/users/profile` endpoint is working
- Check browser console for errors

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **React Router v6** - Routing
- **Axios** - HTTP client
- **Context API** - State management
- **CSS3** - Styling with animations

## Future Enhancements

- [ ] Password strength indicator
- [ ] Email verification
- [ ] Password reset functionality
- [ ] Profile editing
- [ ] Avatar upload
- [ ] Dark mode
- [ ] Remember me functionality
- [ ] Social login integration
- [ ] Multi-factor authentication

## License

MIT License

## Support

For issues or questions, please refer to the backend README or create an issue in the repository.
