import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { SocketProvider } from './contexts/SocketContext';
import { LocationProvider } from './contexts/LocationContext';
import PublicLandingPage from './pages/PublicLandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import BusinessProfilePage from './pages/BusinessProfilePage';
import ChatListPage from './pages/ChatListPage';
import ChatRoomPage from './pages/ChatRoomPage';
import ProfilePage from './pages/ProfilePage';
import BusinessDashboard from './pages/BusinessDashboard';
import MyMapPage from './pages/MyMapPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import Layout from './components/Layout';

/* ===== Auth guards ===== */
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!user) return <Navigate to="/landing" replace />;
  return <>{children}</>;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (user) return <Navigate to="/app" replace />;
  return <>{children}</>;
}

function LoadingScreen() {
  return (
    <div className="h-full flex items-center justify-center bg-bg">
      <div className="text-center">
        <div className="w-8 h-8 border-[3px] border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-4" />
        <p className="text-text-3 text-sm font-medium">Chargement...</p>
      </div>
    </div>
  );
}

/* ===== Routes ===== */
function AppRoutes() {
  const { loading } = useAuth();

  if (loading) return <LoadingScreen />;

  return (
    <Routes>
      {/* Public landing - accessible without login */}
      <Route path="/landing" element={<PublicLandingPage />} />

      {/* Auth pages - redirect to /app if already logged in */}
      <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      {/* Protected app pages */}
      <Route path="/app" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<HomePage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="business/:id" element={<BusinessProfilePage />} />
        <Route path="chat" element={<ChatListPage />} />
        <Route path="chat/:conversationId" element={<ChatRoomPage />} />
        <Route path="mymap" element={<MyMapPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="dashboard" element={<BusinessDashboard />} />
      </Route>

      {/* Public business profile - accessible without login */}
      <Route path="/business/:id" element={<BusinessProfilePage />} />

      {/* Default: go to landing */}
      <Route path="*" element={<Navigate to="/landing" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <SocketProvider>
          <LocationProvider>
            <AppRoutes />
          </LocationProvider>
        </SocketProvider>
      </AuthProvider>
    </Router>
  );
}
