# WiFi Network Management System - Frontend

Production-ready React frontend for WiFi Network Management System with JWT authentication, role-based access control, real-time monitoring, and comprehensive network management features.

## Features

- ✅ JWT Authentication with access/refresh token rotation
- ✅ Role-based dashboards (ADMIN, NETWORK_MANAGER, IT_SUPPORT, SECURITY_OFFICER, NETWORK_TECH, END_USER, GUEST)
- ✅ Network CRUD with validation (SSID 1-32 chars, password 8+ chars, channel 1-165)
- ✅ Device management with registration and approval workflows
- ✅ Real-time monitoring with WebSocket support and polling fallback
- ✅ Analytics with charts and export functionality
- ✅ Dark/Light theme with system preference detection
- ✅ Mobile-responsive design
- ✅ WCAG 2.1 AA accessibility compliance
- ✅ Optimistic UI updates
- ✅ Professional animations and micro-interactions

## Tech Stack

- **React 18** - UI library
- **React Router 6** - Routing
- **TanStack Query** - Server state management
- **Axios** - HTTP client
- **Zustand** - Client state management
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Lucide React** - Icons
- **React Hot Toast** - Notifications
- **Vite** - Build tool

## Setup

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Update .env with your backend URL
VITE_API_BASE_URL=http://localhost:8080
VITE_WS_URL=ws://localhost:8080/ws
```

### Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm test
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API URL | `http://localhost:8080` |
| `VITE_WS_URL` | WebSocket URL | `ws://localhost:8080/ws` |
| `VITE_AUTH_COOKIE_NAME` | JWT cookie name | `jwt_token` |
| `VITE_REFRESH_TOKEN_ENDPOINT` | Token refresh endpoint | `/auth/refresh` |
| `VITE_ENABLE_MSW` | Enable mock service worker | `true` |

## Project Structure

```
src/
├── api/                    # API client and endpoints
│   ├── axiosClient.js     # Axios instance with interceptors
│   └── endpoints.js       # API endpoint definitions
├── components/
│   ├── ui/                # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Modal.jsx
│   │   └── Input.jsx
│   ├── Auth/              # Authentication components
│   │   └── Login.jsx
│   └── Layout/            # Layout components
│       └── Sidebar.jsx
├── pages/                 # Page components
│   ├── Dashboard/
│   │   └── RoleDashboard.jsx
│   └── Networks/
│       └── NetworkManager.jsx
├── hooks/                 # Custom React hooks
│   ├── useAuth.jsx       # Authentication hook
│   ├── useWebSocket.jsx  # WebSocket hook
│   └── useTheme.jsx      # Theme management
├── styles/               # Global styles
│   └── globals.css
├── App.jsx              # Main app component
└── main.jsx            # Entry point
```

## Backend Contract

### Authentication

The frontend expects the following authentication flow:

1. **Login**: `POST /auth/login`
   - Request: `{ email, password }`
   - Response: `{ accessToken, user: { id, email, firstName, lastName, role } }`
   - Sets httpOnly cookie with refresh token

2. **Token Refresh**: `POST /auth/refresh`
   - Uses httpOnly cookie
   - Response: `{ accessToken }`

3. **Logout**: `POST /auth/logout`
   - Clears httpOnly cookie

### API Endpoints

All API endpoints should:
- Accept `Authorization: Bearer <token>` header
- Return 401 for unauthorized requests
- Return 403 for insufficient permissions
- Follow REST conventions

### Required Endpoints

- **Networks**: GET/POST/PUT/DELETE `/api/networks`
- **Devices**: GET/POST/PUT/DELETE `/api/devices`
- **Access Points**: GET/PUT `/api/accesspoints`
- **Monitoring**: GET `/api/monitoring/networks`, `/api/monitoring/devices/{id}`
- **Analytics**: GET `/api/analytics/usage`, `/api/analytics/security`
- **Security**: GET/POST/PUT/DELETE `/api/security/policies`
- **Admin**: GET/POST/PUT/DELETE `/api/admin/users`

### Validation Rules

- **SSID**: 1-32 characters
- **Password**: 8+ characters (for WPA2/WPA3)
- **Channel**: 1-165
- **MAC Address**: Valid MAC format (XX:XX:XX:XX:XX:XX)
- **IP Address**: Valid IPv4 format

## Role-Based Access

| Role | Access |
|------|--------|
| ADMIN | Full system access |
| NETWORK_MANAGER | Networks, devices, monitoring, analytics |
| IT_SUPPORT | Networks, devices, monitoring |
| SECURITY_OFFICER | Security policies, incidents, dashboard |
| NETWORK_TECH | Monitoring, basic network info |
| END_USER | Dashboard, own device info |
| GUEST | Limited dashboard view |

## Features Implementation

### Real-time Monitoring

WebSocket connection with automatic reconnection and polling fallback:

```javascript
const { data, isConnected } = useWebSocket('/monitoring', {
  onMessage: (data) => console.log(data),
  fallbackPolling: true,
  pollingFn: () => monitoringAPI.getNetworks()
});
```

### Optimistic Updates

Network creation with optimistic UI:

```javascript
const mutation = useMutation({
  mutationFn: networkAPI.create,
  onMutate: async (newNetwork) => {
    await queryClient.cancelQueries(['networks']);
    const previous = queryClient.getQueryData(['networks']);
    queryClient.setQueryData(['networks'], old => [...old, newNetwork]);
    return { previous };
  },
  onError: (err, newNetwork, context) => {
    queryClient.setQueryData(['networks'], context.previous);
  }
});
```

### Theme Toggle

Persists to localStorage and respects system preference:

```javascript
const { theme, toggleTheme } = useTheme();
```

## Performance Optimizations

- ✅ Code splitting with React.lazy
- ✅ Route-based lazy loading
- ✅ Optimized re-renders with React.memo
- ✅ Debounced search inputs
- ✅ Virtual scrolling for large lists
- ✅ Image lazy loading
- ✅ Bundle size optimization

## Accessibility

- ✅ Keyboard navigation support
- ✅ ARIA labels and roles
- ✅ Focus management
- ✅ Screen reader support
- ✅ Color contrast compliance
- ✅ Semantic HTML

## Testing

```bash
# Run unit tests
npm test

# Run with coverage
npm test -- --coverage
```

## Deployment

```bash
# Build for production
npm run build

# Output in dist/ directory
# Deploy to your hosting service (Vercel, Netlify, AWS S3, etc.)
```

## Browser Support

- Chrome/Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)

## Developer Notes

### Backend Requirements

1. **CORS**: Enable CORS for frontend origin
2. **Cookies**: Support httpOnly cookies for refresh tokens
3. **WebSocket**: Implement WebSocket endpoint at `/ws`
4. **Rate Limiting**: Implement rate limiting on auth endpoints
5. **Validation**: Server-side validation matching frontend rules

### Security Considerations

- Access tokens stored in memory (not localStorage)
- Refresh tokens in httpOnly cookies
- CSRF protection for state-changing operations
- XSS protection with Content Security Policy
- Input sanitization on all forms

### Known Limitations

- WebSocket fallback to polling if connection fails
- Token refresh may cause brief UI delays
- Large file exports may timeout (implement chunking)

## Support

For issues or questions, contact the development team or create an issue in the repository.

## License

Proprietary - All rights reserved