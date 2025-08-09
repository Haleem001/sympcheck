
import './App.css'
// import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
// import { AuthProvider, useAuth } from './contexts/AuthContext';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// const queryClient = new QueryClient();
import Login from './components/Login';
const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  return children;
};
function App() {
  

  return (
<Login />
  )
}

export default App
