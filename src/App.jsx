import React, { useState, useEffect } from 'react';
import MainPage from './MainPage';
import AdminPage from './AdminPage';
import LoginPage from './LoginPage';

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.hash);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const handleHashChange = () => setCurrentPath(window.location.hash);
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Si la ruta es #admin
  if (currentPath === '#admin') {
    if (!isAuthenticated) {
      return <LoginPage onLogin={() => setIsAuthenticated(true)} />;
    }
    return <AdminPage />;
  }

  // Por defecto mostrar la página de la rifa
  return <MainPage />;
}

export default App;