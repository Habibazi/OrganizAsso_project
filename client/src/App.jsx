import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import AuthContainer from './components/auth/AuthContainer.jsx';
import MainPage from './components/layout/MainPage.jsx';

function AppContent() {
  const { user, loading } = useAuth();

  if (loading) {
    return <main className="page"><p>Chargement de la session...</p></main>;
  }

  return user ? <MainPage user={user} /> : <AuthContainer />;
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
