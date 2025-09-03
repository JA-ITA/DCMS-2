import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import LicenceApplication from './pages/LicenceApplication';
import LicenceUpgrade from './pages/LicenceUpgrade';
import Documents from './pages/Documents';
import TestSchedule from './pages/TestSchedule';
import MedicalCertification from './pages/MedicalCertification';
import NotFound from './pages/NotFound';

const App = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Routes>
      <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />} />
      <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/dashboard" />} />
      
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
        <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/profile" element={isAuthenticated ? <Profile /> : <Navigate to="/login" />} />
        <Route path="/licence/apply" element={isAuthenticated ? <LicenceApplication /> : <Navigate to="/login" />} />
        <Route path="/licence/upgrade" element={isAuthenticated ? <LicenceUpgrade /> : <Navigate to="/login" />} />
        <Route path="/documents" element={isAuthenticated ? <Documents /> : <Navigate to="/login" />} />
        <Route path="/test/schedule" element={isAuthenticated ? <TestSchedule /> : <Navigate to="/login" />} />
        <Route path="/medical" element={isAuthenticated ? <MedicalCertification /> : <Navigate to="/login" />} />
      </Route>
      
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;