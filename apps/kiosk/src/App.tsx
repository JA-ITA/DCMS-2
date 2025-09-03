import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import Login from './pages/Login';
import TestSession from './pages/TestSession';
import TestComplete from './pages/TestComplete';
import NotFound from './pages/NotFound';

const App = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Routes>
      <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/test-session" />} />
      <Route path="/" element={<Navigate to={isAuthenticated ? "/test-session" : "/login"} />} />
      <Route path="/test-session" element={isAuthenticated ? <TestSession /> : <Navigate to="/login" />} />
      <Route path="/test-complete" element={isAuthenticated ? <TestComplete /> : <Navigate to="/login" />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;