import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext.jsx';
import { assets } from '../assets/assets.js';
import toast from 'react-hot-toast';
import { useNavigate, useLocation } from 'react-router-dom';

const Sidebar = ({ isMenuOpen, setIsMenuOpen }) => {
    const { user, theme, setTheme, chats, selectedChat, setSelectedChat, createNewChat, token, axios, fetchUserChats, logout } = useAppContext();
    const navigate = useNavigate();
    const location = useLocation();
    const [searchTerm, setSearchTerm] = useState('');
    const [deletingChatId, setDeletingChatId] = useState(null);
    const [isCreatingChat, setIsCreatingChat] = useState(false);

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    const handleLogout = () => {
        logout();
        setIsMenuOpen(false);
    };

    const deleteChat = async (e, chatId) => {
        e.stopPropagation();
        if (deletingChatId) return;
        
        try {
            const confirm = window.confirm("Are you sure you want to delete this chat?");
            if (!confirm) return;
            
            setDeletingChatId(chatId);
            const { data } = await axios.post('/api/chat/delete', { chatId }, {
                headers: { Authorization: token }
            });
            
            if (data.success) {
                await fetchUserChats();
                if (selectedChat?._id === chatId) {
                    setSelectedChat(chats.find(c => c._id !== chatId) || null);
                }
                toast.success(data.message);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to delete chat');
        } finally {
            setDeletingChatId(null);
        }
    };

    const handleNewChat = async () => {
        if (isCreatingChat) return;
        setIsCreatingChat(true);
        try {
            const newChat = await createNewChat();
            if (newChat) {
                setIsMenuOpen(false);
                navigate('/');
            }
        } catch (error) {
            console.error('Error creating chat:', error);
        } finally {
            setIsCreatingChat(false);
        }
    };

    const handleChatSelect = (chat) => {
        if (chat && chat._id) {
            setSelectedChat(chat);
            if (location.pathname !== '/') {
                navigate('/');
            }
            setIsMenuOpen(false);
        }
    };

    const navigateToCommunity = () => {
        navigate('/community');
        setIsMenuOpen(false);
    };

    const navigateToCredits = () => {
        navigate('/credits');
        setIsMenuOpen(false);
    };

    const getChatPreview = (chat) => {
        if (!chat) return 'New Chat';
        if (chat.messages && chat.messages.length > 0) {
            const lastMessage = chat.messages[chat.messages.length - 1];
            if (lastMessage?.content) {
                const content = typeof lastMessage.content === 'string' ? lastMessage.content : 'New Chat';
                return content.slice(0, 32) + (content.length > 32 ? '...' : '');
            }
        }
        return chat.name || 'New Chat';
    };

    const getChatLastMessage = (chat) => {
        if (!chat || !chat.messages || chat.messages.length === 0) return 'No messages';
        const lastMessage = chat.messages[chat.messages.length - 1];
        if (lastMessage.role === 'user') return `You: ${lastMessage.content.slice(0, 20)}...`;
        return `AI: ${lastMessage.content.slice(0, 20)}...`;
    };

    const filteredChats = chats?.filter(chat => {
        if (!chat) return false;
        const preview = getChatPreview(chat);
        return preview.toLowerCase().includes(searchTerm.toLowerCase());
    }) || [];

    const userCredits = Math.max(0, user?.credits || 0);
    const isLowCredits = userCredits <= 5 && userCredits > 0;
    const isNoCredits = userCredits === 0;

    return (
        <>
            {isMenuOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden" onClick={() => setIsMenuOpen(false)} />
            )}
            
            <div className={`fixed md:relative z-50 flex flex-col h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 transition-all duration-300 ${
                isMenuOpen ? 'w-64 left-0' : 'w-0 left-[-256px] md:w-64 md:left-0'
            } overflow-hidden`}>
                <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
                    <div className="flex items-center justify-between">
                        <h1 className="text-xl font-bold text-purple-600 dark:text-purple-400">QuickGPT</h1>
                        <button onClick={() => setIsMenuOpen(false)} className="md:hidden text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200">
                            ✕
                        </button>
                    </div>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4">
                    <button 
                        onClick={handleNewChat} 
                        disabled={isCreatingChat} 
                        className="flex items-center gap-2 w-full p-3 mb-4 border border-gray-300 dark:border-gray-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition disabled:opacity-50"
                    >
                        {assets && assets.add_icon && <img src={assets.add_icon} className="w-5 not-dark:invert" alt="add" />}
                        <span className="text-sm dark:text-white">{isCreatingChat ? 'Creating...' : 'New Chat'}</span>
                    </button>

                    <div className="mb-4 relative">
                        <input 
                            type="text"
                            placeholder="Search conversations..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full p-2 pl-8 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                        <svg className="absolute left-2 top-2.5 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        {searchTerm && (
                            <button 
                                onClick={() => setSearchTerm('')}
                                className="absolute right-2 top-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                            >
                                ✕
                            </button>
                        )}
                    </div>

                    <div className="mb-4">
                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">Recent Chats</div>
                        <div className="space-y-1">
                            {filteredChats.length > 0 ? (
                                filteredChats.map((chat) => (
                                    <div 
                                        key={chat._id}
                                        onClick={() => handleChatSelect(chat)}
                                        className={`flex justify-between items-center group p-2 rounded-md cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition ${
                                            selectedChat?._id === chat._id ? 'bg-purple-100 dark:bg-purple-900/30' : ''
                                        }`}
                                    >
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm dark:text-white truncate font-medium">
                                                {getChatPreview(chat)}
                                            </p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                                {getChatLastMessage(chat)}
                                            </p>
                                        </div>
                                        {assets && assets.bin_icon && (
                                            <button
                                                className={`ml-2 p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${deletingChatId === chat._id ? 'opacity-30 pointer-events-none' : 'opacity-0 group-hover:opacity-100'}`}
                                                onClick={(e) => deleteChat(e, chat._id)}
                                                disabled={deletingChatId === chat._id}
                                            >
                                                <img 
                                                    src={assets.bin_icon} 
                                                    className="w-4 not-dark:invert"
                                                    alt="delete"
                                                />
                                            </button>
                                        )}
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
                                    {searchTerm ? 'No chats found' : 'No chats yet'}
                                </p>
                            )}
                        </div>
                    </div>

                    <button 
                        onClick={navigateToCommunity}
                        className="flex items-center gap-2 w-full p-3 mb-2 border border-gray-300 dark:border-gray-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                    >
                        {assets && assets.gallery_icon && <img src={assets.gallery_icon} className="w-4 not-dark:invert" alt="community" />}
                        <p className="text-sm dark:text-white">Community Images</p>
                    </button>

                    <button 
                        onClick={navigateToCredits}
                        className={`flex items-center gap-2 w-full p-3 mb-2 border rounded-md cursor-pointer transition ${
                            isNoCredits 
                                ? 'border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30' 
                                : isLowCredits 
                                    ? 'border-orange-300 dark:border-orange-700 bg-orange-50 dark:bg-orange-900/20 hover:bg-orange-100 dark:hover:bg-orange-900/30'
                                    : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800'
                        }`}
                    >
                        {assets && assets.diamond_icon && <img src={assets.diamond_icon} className="w-4 not-dark:invert" alt="credits" />}
                        <div className="flex flex-col text-sm flex-1 text-left">
                            <p className="dark:text-white">
                                Credits: <span className={`font-bold ${
                                    isNoCredits 
                                        ? 'text-red-600 dark:text-red-400' 
                                        : isLowCredits 
                                            ? 'text-orange-600 dark:text-orange-400'
                                            : 'text-purple-600 dark:text-purple-400'
                                }`}>
                                    {userCredits}
                                </span>
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                {isNoCredits 
                                    ? '⚠️ No credits left! Purchase to continue' 
                                    : isLowCredits 
                                        ? `⚠️ Low credits! Only ${userCredits} left`
                                        : 'Purchase credits to use QuickGPT'}
                            </p>
                        </div>
                    </button>
                </div>

                <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex-shrink-0">
                    <div className="flex items-center justify-between gap-2 p-3 mb-2 border border-gray-300 dark:border-gray-600 rounded-md">
                        <div className="flex items-center gap-2 text-sm">
                            {assets && assets.theme_icon && <img src={assets.theme_icon} className="w-4 not-dark:invert" alt="theme" />}
                            <p className="dark:text-white">Dark Mode</p>
                        </div>
                        <label className="relative inline-flex cursor-pointer">
                            <input 
                                type="checkbox"
                                className="sr-only peer"
                                checked={theme === 'dark'}
                                onChange={toggleTheme}
                            />
                            <div className="w-9 h-5 bg-gray-400 rounded-full peer-checked:bg-purple-600 transition-all"></div>
                            <span className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform peer-checked:translate-x-4"></span>
                        </label>
                    </div>

                    {user && (
                        <div className="flex items-center justify-between gap-2 p-3 border border-gray-300 dark:border-gray-600 rounded-md">
                            <div className="flex-1 min-w-0">
                                <p className="text-sm dark:text-white truncate font-medium">{user.name || 'User'}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user.email || ''}</p>
                            </div>
                            {assets && assets.logout_icon && (
                                <button 
                                    onClick={handleLogout}
                                    className="h-5 cursor-pointer not-dark:invert opacity-70 hover:opacity-100 transition"
                                >
                                    <img src={assets.logout_icon} alt="logout" className="h-5" />
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default Sidebar;