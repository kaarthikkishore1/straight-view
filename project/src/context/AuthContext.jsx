/**
 * Authentication Context
 * 
 * Provides authentication state and methods throughout the app
 * using React Context API with Appwrite backend.
 */
import { createContext, useContext, useState, useEffect } from 'react';
import { account } from '../lib/appwrite';
import { ID } from 'appwrite';

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check if user is already logged in on mount
    useEffect(() => {
        checkUser();
    }, []);

    const checkUser = async () => {
        try {
            const session = await account.get();
            setUser(session);
        } catch {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    /**
     * Login with email and password
     * @param {string} email 
     * @param {string} password 
     */
    const login = async (email, password) => {
        try {
            await account.createEmailPasswordSession(email, password);
            const session = await account.get();
            setUser(session);
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    };

    /**
     * Create a new account
     * @param {string} name 
     * @param {string} email 
     * @param {string} password 
     */
    const signup = async (name, email, password) => {
        try {
            await account.create(ID.unique(), email, password, name);
            // Auto-login after signup
            await account.createEmailPasswordSession(email, password);
            const session = await account.get();
            setUser(session);
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    };

    /**
     * Logout current user
     */
    const logout = async () => {
        try {
            await account.deleteSession('current');
            setUser(null);
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    };

    const value = {
        user,
        loading,
        login,
        signup,
        logout,
        checkUser,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
