import React, { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import toast from "react-hot-toast";

const SERVER_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:3000';
axios.defaults.baseURL = SERVER_URL;

console.log('🔗 Axios connecting to server at:', axios.defaults.baseURL);

const AppContext = createContext(null);

export const AppContextProvider = ({ children }) => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [chats, setChats] = useState([]);
    const [selectedChat, setSelectedChat] = useState(null);
    const [theme, setTheme] = useState(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) return savedTheme;
        if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
        return 'light';
    });
    const [token, setToken] = useState(null);
    const [loadingUser, setLoadingUser] = useState(true);

    useEffect(() => {
        const storedToken = localStorage.getItem('token');
        if (storedToken) {
            setToken(storedToken);
        } else {
            setLoadingUser(false);
        }
    }, []);

    const fetchuser = async () => {
        const currentToken = token || localStorage.getItem('token');
        if (!currentToken) {
            setLoadingUser(false);
            return;
        }
        
        try {
            const { data } = await axios.get('/api/user/data', {
                headers: { Authorization: currentToken }
            });
            
            if (data.success && data.user) {
                setUser(data.user);
                return data.user;
            } else {
                localStorage.removeItem('token');
                setToken(null);
                setUser(null);
                return null;
            }
        } catch (error) {
            console.error('❌ Fetch user error:', error);
            if (error.response?.status === 401) {
                localStorage.removeItem('token');
                setToken(null);
            }
            setUser(null);
            return null;
        } finally {
            setLoadingUser(false);
        }
    };

    const fetchUserChats = async () => {
        const currentToken = token || localStorage.getItem('token');
        if (!currentToken || !user) return;
        
        try {
            const { data } = await axios.get('/api/chat/get', {
                headers: { Authorization: currentToken }
            });
            if (data.success) {
                setChats(data.chats || []);
                if (data.chats && data.chats.length > 0 && !selectedChat) {
                    setSelectedChat(data.chats[0]);
                }
                return data.chats;
            }
            return [];
        } catch (error) {
            console.error('❌ Fetch chats error:', error);
            return [];
        }
    };

    const createNewChat = async () => {
        const currentToken = token || localStorage.getItem('token');
        try {
            if (!user || !currentToken) {
                toast.error('Login to create a new chat');
                return null;
            }
            const { data } = await axios.get('/api/chat/create', {
                headers: { Authorization: currentToken }
            });
            if (data.success) {
                await fetchUserChats();
                if (data.chat) {
                    setSelectedChat(data.chat);
                }
                toast.success('New chat created');
                return data.chat;
            }
            toast.error(data.message);
            return null;
        } catch (error) {
            console.error('❌ Create chat error:', error);
            toast.error(error.response?.data?.message || error.message);
            return null;
        }
    };

    const addCredits = async (amount) => {
        const currentToken = token || localStorage.getItem('token');
        try {
            const { data } = await axios.post('/api/user/add-credits', { amount }, {
                headers: { Authorization: currentToken }
            });
            if (data.success) {
                setUser(prev => ({ ...prev, credits: data.credits }));
                toast.success(`Added ${amount} credits successfully!`);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
        setChats([]);
        setSelectedChat(null);
        toast.success('Logged out successfully');
        navigate('/');
    };

    useEffect(() => {
        if (token) {
            fetchuser();
        }
    }, [token]);

    useEffect(() => {
        if (user && token) {
            fetchUserChats();
        }
    }, [user]);

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [theme]);

    const value = {
        user,
        setUser,
        chats,
        setChats,
        selectedChat,
        setSelectedChat,
        theme,
        setTheme,
        createNewChat,
        loadingUser,
        fetchUserChats,
        token,
        setToken,
        addCredits,
        logout,
        axios
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within an AppContextProvider');
    }
    return context;
};