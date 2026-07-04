import { Switch, Route, Redirect } from 'wouter'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { ThemeProvider } from './contexts/ThemeContext'

import LoginPage from './pages/LoginPage'
import SignUpPage from './pages/SignUpPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import OtpVerificationPage from './pages/OtpVerificationPage'
import ResetPasswordPage from './pages/ResetPasswordPage'
import HomePage from './pages/HomePage'
import SearchPage from './pages/SearchPage'
import MovieDetailsPage from './pages/MovieDetailsPage'
import MovieChatPage from './pages/MovieChatPage'
import ProfilePage from './pages/ProfilePage'
import EditProfilePage from './pages/EditProfilePage'
import DiscoverPage from './pages/DiscoverPage'
import NotificationsPage from './pages/NotificationsPage'
import SettingsPage from './pages/SettingsPage'
import ReviewPage from './pages/ReviewPage'
import FollowersPage from './pages/FollowersPage'
import WatchlistPage from './pages/WatchlistPage'
import AppLayout from './components/layout/AppLayout'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 1000 * 60 * 5,
      refetchOnWindowFocus: false,
    },
  },
})

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth()
  if (isLoading) return null
  if (!isAuthenticated) return <Redirect to="/login" />
  return <>{children}</>
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth()
  if (isLoading) return null
  if (isAuthenticated) return <Redirect to="/home" />
  return <>{children}</>
}

function AppRoutes() {
  return (
    <Switch>
      <Route path="/">
        <Redirect to="/home" />
      </Route>

      <Route path="/login">
        <PublicRoute><LoginPage /></PublicRoute>
      </Route>
      <Route path="/signup">
        <PublicRoute><SignUpPage /></PublicRoute>
      </Route>
      <Route path="/forgot-password">
        <PublicRoute><ForgotPasswordPage /></PublicRoute>
      </Route>
      <Route path="/verify-otp">
        <PublicRoute><OtpVerificationPage /></PublicRoute>
      </Route>
      <Route path="/reset-password">
        <PublicRoute><ResetPasswordPage /></PublicRoute>
      </Route>

      <Route path="/home">
        <ProtectedRoute>
          <AppLayout><HomePage /></AppLayout>
        </ProtectedRoute>
      </Route>
      <Route path="/search">
        <ProtectedRoute>
          <AppLayout><SearchPage /></AppLayout>
        </ProtectedRoute>
      </Route>
      <Route path="/discover">
        <ProtectedRoute>
          <AppLayout><DiscoverPage /></AppLayout>
        </ProtectedRoute>
      </Route>
      <Route path="/notifications">
        <ProtectedRoute>
          <AppLayout><NotificationsPage /></AppLayout>
        </ProtectedRoute>
      </Route>
      <Route path="/movies/:id">
        <ProtectedRoute>
          <AppLayout><MovieDetailsPage /></AppLayout>
        </ProtectedRoute>
      </Route>
      <Route path="/movies/:id/chat">
        <ProtectedRoute>
          <AppLayout><MovieChatPage /></AppLayout>
        </ProtectedRoute>
      </Route>
      <Route path="/reviews/:id">
        <ProtectedRoute>
          <AppLayout><ReviewPage /></AppLayout>
        </ProtectedRoute>
      </Route>
      <Route path="/profile/:userId">
        <ProtectedRoute>
          <AppLayout><ProfilePage /></AppLayout>
        </ProtectedRoute>
      </Route>
      <Route path="/profile/:userId/followers">
        <ProtectedRoute>
          <AppLayout><FollowersPage /></AppLayout>
        </ProtectedRoute>
      </Route>
      <Route path="/profile/:userId/watchlist">
        <ProtectedRoute>
          <AppLayout><WatchlistPage /></AppLayout>
        </ProtectedRoute>
      </Route>
      <Route path="/settings">
        <ProtectedRoute>
          <AppLayout><SettingsPage /></AppLayout>
        </ProtectedRoute>
      </Route>
      <Route path="/edit-profile">
        <ProtectedRoute>
          <AppLayout><EditProfilePage /></AppLayout>
        </ProtectedRoute>
      </Route>

      <Route>
        <Redirect to="/home" />
      </Route>
    </Switch>
  )
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  )
}
