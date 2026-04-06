import { createContext, useContext, useState, useEffect } from 'react';
import { account, ADMIN_EMAILS } from '../lib/appwrite';
import { usersService } from '../lib/db';
import { ID } from 'appwrite';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in on mount
  useEffect(() => {
    checkUser();
  }, []);

  const buildUserData = (session) => ({
    id: session.$id,
    name: session.name,
    email: session.email,
    role: ADMIN_EMAILS.includes(session.email) ? 'admin' : 'user',
    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(session.name)}&background=a855f7&color=fff&bold=true`,
    joinedAt: session.$createdAt,
  });

  const checkUser = async () => {
    try {
      const session = await account.get();
      const userData = buildUserData(session);
      setUser(userData);

      // Sync user to database
      try {
        await usersService.upsert(session.$id, {
          name: session.name,
          email: session.email,
          role: userData.role,
        });
      } catch (e) {
        console.warn('Could not sync user to DB:', e);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      await account.createEmailPasswordSession(email, password);
      const session = await account.get();
      const userData = buildUserData(session);
      setUser(userData);

      // Sync to database
      try {
        await usersService.upsert(session.$id, {
          name: session.name,
          email: session.email,
          role: userData.role,
        });
      } catch (e) {
        console.warn('Could not sync user to DB:', e);
      }

      return userData;
    } catch (err) {
      throw new Error(err.message || 'Login failed');
    }
  };

  const signup = async (name, email, password) => {
    try {
      await account.create(ID.unique(), email, password, name);
      // Auto login after signup
      await account.createEmailPasswordSession(email, password);
      const session = await account.get();
      const userData = buildUserData(session);
      setUser(userData);

      // Save user to database
      try {
        await usersService.upsert(session.$id, {
          name: session.name,
          email: session.email,
          role: userData.role,
        });
      } catch (e) {
        console.warn('Could not save user to DB:', e);
      }

      return userData;
    } catch (err) {
      throw new Error(err.message || 'Signup failed');
    }
  };

  const logout = async () => {
    try {
      await account.deleteSession('current');
    } catch (err) {
      console.error('Logout error:', err);
    }
    setUser(null);
  };

  const isAuthenticated = !!user;
  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated, isAdmin, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
