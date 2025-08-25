import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Auth from './components/Auth';
import Feed from './components/Feed';
import './index.css';

const AppContent: React.FC = () => {
  const { user } = useAuth();

  return (
    <>
      {user ? <Feed /> : <Auth />}
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <div className="App">
        <AppContent />
      </div>
    </AuthProvider>
  );
}

export default App;