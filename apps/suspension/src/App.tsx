import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SuspensionList from './pages/SuspensionList';
import SuspensionDetail from './pages/SuspensionDetail';
import CreateSuspension from './pages/CreateSuspension';
import ReinstatementRequests from './pages/ReinstatementRequests';
import Reports from './pages/Reports';
import NotFound from './pages/NotFound';

const App = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Routes>
      <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />} />
      
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
        <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/suspensions" element={isAuthenticated ? <SuspensionList /> : <Navigate to="/login" />} />
        <Route path="/suspensions/:id" element={isAuthenticated ? <SuspensionDetail /> : <Navigate to="/login" />} />
        <Route path="/suspensions/create" element={isAuthenticated ? <CreateSuspension /> : <Navigate to="/login" />} />
        <Route path="/reinstatements" element={isAuthenticated ? <ReinstatementRequests /> : <Navigate to="/login" />} />
        <Route path="/reports" element={isAuthenticated ? <Reports /> : <Navigate to="/login" />} />
      </Route>
      
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;