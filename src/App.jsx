import React, { useState } from 'react';
import Login from '/src/components/Login.jsx';
import SignUp from '/src/components/SignUp.jsx';
import Home from '/src/Home.jsx';
import Admin from '/src/components/Admin.jsx';

const App = () => {
  const [view, setView] = useState('home'); // 'home' | 'login' | 'signup' | 'admin'
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin = (user) => {
    setCurrentUser(user);
    setView('home');
  };

  return (
    <>
      {view === 'home' && (
        <Home
          onGoLogin={() => setView('login')}
          onGoSignUp={() => setView('signup')}
          onGoAdmin={() => setView('admin')}
          isAdmin={!!(currentUser && currentUser.isAdmin)}
        />
      )}
      {view === 'login' && <Login onShowSignUp={() => setView('signup')} onLogin={handleLogin} />}
      {view === 'signup' && <SignUp onShowLogin={() => setView('login')} />}
      {view === 'admin' && <Admin />}
    </>
  );
};

export default App;