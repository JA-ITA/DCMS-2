import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CandidateList from './pages/CandidateList';
import CandidateDetail from './pages/CandidateDetail';
import DocumentVerification from './pages/DocumentVerification';
import TestManagement from './pages/TestManagement';
import TestItemBank from './pages/TestItemBank';
import UserManagement from './pages/UserManagement';
import SystemConfig from './pages/SystemConfig';
import NotFound from './pages/NotFound';

const App = () => {
  const { isAuthenticated, loading, user } = useAuth();
  const isAdmin = user?.role === 'ADMIN';

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Routes>
      <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />} />
      
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
        <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/candidates" element={isAuthenticated ? <CandidateList /> : <Navigate to="/login" />} />
        <Route path="/candidates/:id" element={isAuthenticated ? <CandidateDetail /> : <Navigate to="/login" />} />
        <Route path="/documents" element={isAuthenticated ? <DocumentVerification /> : <Navigate to="/login" />} />
        <Route path="/tests" element={isAuthenticated ? <TestManagement /> : <Navigate to="/login" />} />
        <Route path="/test-items" element={isAuthenticated ? <TestItemBank /> : <Navigate to="/login" />} />
        <Route path="/users" element={isAuthenticated && isAdmin ? <UserManagement /> : <Navigate to="/login" />} />
        <Route path="/config" element={isAuthenticated && isAdmin ? <SystemConfig /> : <Navigate to="/login" />} />
      </Route>
      
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;