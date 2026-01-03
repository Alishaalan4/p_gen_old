import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token') || null);
    const [loading, setLoading] = useState(true);

    const api = axios.create({
        baseURL: 'http://localhost:8000/api',
        headers: {
            'Content-Type': 'application/json',
        },
    });

    if (token) {
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }

    useEffect(() => {
        if (token) {
            localStorage.setItem('token', token);
            api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            // Here you might want to fetch user profile if there's an endpoint for it.
            // Since there isn't a specific 'get me' endpoint that returns user data (dashboard returns generic msg?),
            // we might persist user data in local storage or rely on what's available.
            // For now, we'll assume the user is logged in if the token exists.
            const storedUser = localStorage.getItem('user');
            if (storedUser) {
                setUser(JSON.parse(storedUser));
            }
        } else {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            delete api.defaults.headers.common['Authorization'];
            setUser(null);
        }
        setLoading(false);
    }, [token]);

    const register = async (userData) => {
        try {
            const { data } = await api.post('/auth/register', userData);
            toast.success('Registration successful! Please login.');
            return true;
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.err || 'Registration failed');
            return false;
        }
    };

    const login = async (email, password) => {
        try {
            const { data } = await api.post('/auth/Login', { email, password });
            setToken(data.Token);
            setUser(data.User);
            localStorage.setItem('user', JSON.stringify(data.User));
            toast.success('Login successful!');
            return true;
        } catch (error) {
            console.error(error);
            console.log(error.response?.data);
            toast.error(error.response?.data?.err || 'Login failed');
            return false;
        }
    };

    const logout = () => {
        setToken(null);
        setUser(null);
        toast.success('Logged out');
    };

    const generatePassword = async (options) => {
        try {
            const { data } = await api.post('/password/generate', options);
            return data.password;
        } catch (error) {
            toast.error('Failed to generate password');
            throw error;
        }
    };

    const value = {
        user,
        token,
        loading,
        register,
        login,
        logout,
        generatePassword,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
