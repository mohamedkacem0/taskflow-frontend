import { createContext, useContext, useState } from 'react';
import { startDemo, endDemo } from '../api/demo';

const AuthContext = createContext();

export function AuthProvider({ children }) { // children are the elements inside <AuthProvider> to get auth access
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (userData, token) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  // no account and no token: only a fake user and fake data in this browser
  const loginDemo = () => {
    const demoUser = { name: 'Invitado', isDemo: true };
    startDemo();
    localStorage.setItem('user', JSON.stringify(demoUser));
    setUser(demoUser);
  };

  const logout = () => {
    endDemo();
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, loginDemo, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}