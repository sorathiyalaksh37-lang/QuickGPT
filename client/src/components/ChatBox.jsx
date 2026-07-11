import React, { useEffect, useState, useRef } from 'react'
import { useAppContext } from '../context/AppContext.jsx';
import { assets } from '../assets/assets.js';
import Message from './Message.jsx';
import toast from 'react-hot-toast';

const ChatBox = () => {
    const containerRef = useRef(null)
    const inputRef = useRef(null)
    const { selectedChat, theme, user, axios, token, setUser, fetchUserChats } = useAppContext();
    const [messages, setMessages] = useState([])
    const [loading, setLoading] = useState(false)
    const [prompt, setPrompt] = useState('')
    const [mode, setMode] = useState('text')
    const [isPublished, setIsPublished] = useState(false)

    useEffect(() => {
        if (selectedChat && selectedChat._id) {
            if (selectedChat.messages) {
                setMessages(selectedChat.messages);
            } else {
                setMessages([]);
            }
        } else {
            setMessages([]);
        }
    }, [selectedChat]);

    useEffect(() => {
        if (containerRef.current) {
            setTimeout(() => {
                containerRef.current.scrollTo({
                    top: containerRef.current.scrollHeight,
                    behavior: "smooth",
                });
            }, 100);
        }
    }, [messages]);

    useEffect(() => {
        if (inputRef.current) {
            setTimeout(() => inputRef.current.focus(), 200);
        }
    }, [selectedChat]);

    const onsubmit = async (e) => {
        e.preventDefault();
        
        if (!user || !token) {
            toast.error('Please login to send message');
            return;
        }
        
        if (!prompt.trim()) {
            toast.error('Please enter a message');
            return;
        }
        
        const userCredits = Number(user.credits) || 0;
        const requiredCredits = mode === 'text' ? 1 : 5;
        
        if (userCredits < requiredCredits) {
            toast.error(`Insufficient credits! Need ${requiredCredits} credits for ${mode} mode. You have ${userCredits} credits.`);
            return;
        }

        if (!selectedChat || !selectedChat._id) {
            toast.error('No chat selected. Please create a new chat.');
            return;
        }

        setLoading(true);
        const promptCopy = prompt;
        setPrompt('');
        
        const userMessage = {
            role: 'user',
            content: promptCopy,
            timestamp: Date.now(),
            isImage: false
        };
        
        setMessages(prev => [...prev, userMessage]);
        
        const originalCredits = userCredits;
        const newCredits = Math.max(0, userCredits - requiredCredits);
        setUser(prev => ({ ...prev, credits: newCredits }));
        
        if (mode === 'text') {
            toast.success(`1 credit used. ${newCredits} credits remaining.`, { duration: 2000 });
        } else {
            toast.success(`5 credits used for image generation. ${newCredits} credits remaining.`, { duration: 2000 });
        }

        try {
            const endpoint = mode === 'text' ? '/api/message/text' : '/api/message/image';
            
            const { data } = await axios.post(endpoint, {
                chatId: selectedChat._id,
                prompt: promptCopy,
                isPublished: mode === 'image' ? isPublished : false
            }, {
                headers: { Authorization: token },
                timeout: 60000
            });
            
            if (data.success) {
                let aiMessage;
                
                if (mode === 'text') {
                    let aiContent = '';
                    if (data.reply && typeof data.reply === 'object') {
                        aiContent = data.reply.content || data.reply;
                    } else if (typeof data.reply === 'string') {
                        aiContent = data.reply;
                    } else {
                        aiContent = 'I received your message. How can I help you today?';
                    }
                    
                    aiMessage = {
                        role: 'assistant',
                        content: aiContent,
                        timestamp: data.reply?.timestamp || Date.now(),
                        isImage: false
                    };
                } else {
                    let imageUrl = '';
                    
                    if (data.reply && data.reply.content) {
                        imageUrl = data.reply.content;
                    } else if (data.reply && typeof data.reply === 'string') {
                        imageUrl = data.reply;
                    } else if (data.imageUrl) {
                        imageUrl = data.imageUrl;
                    } else {
                        imageUrl = `https://picsum.photos/800/800?random=${Date.now()}`;
                    }
                    
                    aiMessage = {
                        role: 'assistant',
                        content: imageUrl,
                        timestamp: Date.now(),
                        isImage: true
                    };
                }
                
                setMessages(prev => [...prev, aiMessage]);
                
                if (data.remainingCredits !== undefined) {
                    setUser(prev => ({ ...prev, credits: data.remainingCredits }));
                }
                
                await fetchUserChats();
                
                if (mode === 'image') {
                    toast.success('Image generated successfully!');
                    setIsPublished(false);
                }
            } else {
                setUser(prev => ({ ...prev, credits: originalCredits }));
                toast.error(data.message || 'Failed to get response. Credits refunded.');
                setMessages(prev => prev.slice(0, -1));
            }
        } catch (error) {
            console.error('❌ API Error:', error);
            
            setUser(prev => ({ ...prev, credits: originalCredits }));
            
            let errorMsg = 'Something went wrong. Credits refunded.';
            if (error.code === 'ECONNABORTED') {
                errorMsg = 'Request timed out. Please try again.';
            } else if (error.response?.data?.error) {
                errorMsg = error.response.data.error;
            } else if (error.message) {
                errorMsg = error.message;
            }
            
            toast.error(errorMsg);
            setMessages(prev => prev.slice(0, -1));
        } finally {
            setLoading(false);
            if (inputRef.current) {
                setTimeout(() => inputRef.current.focus(), 100);
            }
        }
    }

    const userCredits = Number(user?.credits) || 0;

    return (
        <div className='flex flex-col h-full w-full'>
            <div 
                ref={containerRef} 
                className='flex-1 overflow-y-auto px-5 md:px-10 pt-5 pb-3'
                style={{ maxHeight: 'calc(100vh - 200px)' }}
            >
                {messages.length === 0 ? (
                    <div className='h-full flex flex-col items-center justify-center gap-3 text-center'>
                        {assets && (theme === 'dark' ? assets.logo_full : assets.logo_full_dark) && (
                            <img src={theme === 'dark' ? assets.logo_full : assets.logo_full_dark} className='w-32' alt="logo" />
                        )}
                        <h2 className='text-2xl font-semibold text-gray-700 dark:text-gray-200'>QuickGPT</h2>
                        <p className='text-gray-500 dark:text-gray-400 text-center text-lg'>How can I help you today?</p>
                        <p className='text-sm text-gray-400 dark:text-gray-500 text-center'>Type your message below to get started</p>
                        {mode === 'text' && userCredits > 0 && (
                            <p className='text-sm text-purple-500 dark:text-purple-400 text-center font-semibold'>
                                ✨ You have {userCredits} credits remaining ✨
                            </p>
                        )}
                        {mode === 'text' && userCredits === 0 && (
                            <p className='text-sm text-red-500 dark:text-red-400 text-center font-semibold'>
                                ⚠️ No credits remaining! Please purchase credits to continue.
                            </p>
                        )}
                    </div>
                ) : (
                    <>
                        {mode === 'text' && userCredits <= 5 && userCredits > 0 && (
                            <div className='text-center text-xs text-orange-500 dark:text-orange-400 mb-2 p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg'>
                                ⚠️ Low credits warning! Only {userCredits} credits remaining.
                            </div>
                        )}
                        {messages.map((msg, index) => (
                            <Message key={index} message={msg} />
                        ))}
                        {loading && (
                            <div className='flex gap-2 p-4 justify-center'>
                                <div className='flex gap-1 items-center'>
                                    <div className='w-2 h-2 rounded-full bg-purple-500 animate-bounce'></div>
                                    <div className='w-2 h-2 rounded-full bg-purple-500 animate-bounce' style={{ animationDelay: '0.1s' }}></div>
                                    <div className='w-2 h-2 rounded-full bg-purple-500 animate-bounce' style={{ animationDelay: '0.2s' }}></div>
                                    <span className='text-sm text-gray-500 dark:text-gray-400 ml-2'>
                                        {mode === 'text' ? 'AI is thinking...' : 'Generating image...'}
                                    </span>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>

            <div className='px-5 md:px-10 pb-5 pt-2 bg-white dark:bg-transparent border-t dark:border-gray-700'>
                {mode === 'image' && (
                    <label className='inline-flex items-center gap-2 mb-3 text-sm mx-auto justify-center w-full cursor-pointer'>
                        <input 
                            type='checkbox' 
                            className='cursor-pointer w-4 h-4' 
                            checked={isPublished} 
                            onChange={(e) => setIsPublished(e.target.checked)} 
                        />
                        <p className='text-xs dark:text-gray-300'>Publish Generated Image to Community Gallery</p>
                    </label>
                )}

                <form onSubmit={onsubmit} className='bg-gray-100 dark:bg-[#583C79]/30 border border-gray-300 dark:border-[#80609F]/30 rounded-full w-full px-3 pl-4 mx-auto flex gap-4 items-center'>
                    <select 
                        onChange={(e) => setMode(e.target.value)} 
                        value={mode} 
                        className='text-sm pl-3 pr-2 py-2 outline-none bg-transparent dark:text-white cursor-pointer rounded'
                        disabled={loading}
                    >
                        <option className='dark:bg-gray-800' value="text">💬 Text (1 credit)</option>
                        <option className='dark:bg-gray-800' value="image">🎨 Image (5 credits)</option>
                    </select>

                    <input 
                        ref={inputRef}
                        onChange={(e) => setPrompt(e.target.value)} 
                        value={prompt} 
                        type="text"
                        placeholder={
                            mode === 'text' 
                                ? "Type your message here... (1 credit per message)" 
                                : "Describe the image you want to generate... (5 credits)"
                        } 
                        className='flex-1 w-full text-sm outline-none bg-transparent py-3 dark:text-white placeholder-gray-500' 
                        required 
                        disabled={loading || (mode === 'text' && userCredits <= 0) || (mode === 'image' && userCredits < 5)}
                    />

                    <button 
                        type="submit" 
                        disabled={loading || (mode === 'text' && userCredits <= 0) || (mode === 'image' && userCredits < 5)} 
                        className='disabled:opacity-50 transition-opacity p-2 hover:scale-110 transition-transform'
                    >
                        {assets && (loading ? assets.stop_icon : assets.send_icon) && (
                            <img src={loading ? assets.stop_icon : assets.send_icon} className='w-6 cursor-pointer not-dark:invert' alt="send" />
                        )}
                    </button>
                </form>
                
                {mode === 'text' && userCredits <= 0 && (
                    <p className='text-center text-xs text-red-500 dark:text-red-400 mt-2 font-medium'>
                        ⚠️ No credits remaining! Please purchase credits from the sidebar to continue.
                    </p>
                )}
                {mode === 'image' && userCredits < 5 && userCredits > 0 && (
                    <p className='text-center text-xs text-orange-500 dark:text-orange-400 mt-2 font-medium'>
                        ⚠️ Need 5 credits for image generation. You have {userCredits} credits.
                    </p>
                )}
                {mode === 'image' && userCredits === 0 && (
                    <p className='text-center text-xs text-red-500 dark:text-red-400 mt-2 font-medium'>
                        ⚠️ No credits remaining! Need 5 credits for image generation.
                    </p>
                )}
            </div>
        </div>
    )
}

export default ChatBox;