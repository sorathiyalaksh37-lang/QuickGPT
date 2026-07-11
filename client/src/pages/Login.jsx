import { useState } from "react";
import React from 'react';
import toast from "react-hot-toast";
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [state, setState] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { axios, setToken, setUser, fetchUserChats } = useAppContext();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }
    
    if (state === 'register' && !name) {
      toast.error('Please enter your name');
      return;
    }
    
    setLoading(true);
    
    const url = state === 'login' ? '/api/user/login' : '/api/user/register';
    const payload = state === 'login' 
      ? { email, password } 
      : { name, email, password };
    
    try {
      const { data } = await axios.post(url, payload);
      
      if (data.success && data.token) {
        localStorage.setItem('token', data.token);
        setToken(data.token);
        
        toast.loading('Loading your account...', { id: 'auth' });
        
        await new Promise(resolve => setTimeout(resolve, 100));
        
        const userDataResponse = await axios.get('/api/user/data', {
          headers: { Authorization: data.token }
        });
        
        if (userDataResponse.data.success && userDataResponse.data.user) {
          setUser(userDataResponse.data.user);
          await fetchUserChats();
          
          toast.dismiss('auth');
          
          const successMsg = state === 'login' 
            ? 'Login successful! Redirecting...' 
            : `Welcome ${name}! You have ${userDataResponse.data.user.credits || 20} credits! Redirecting...`;
          
          toast.success(successMsg);
          
          setTimeout(() => {
            navigate('/');
          }, 500);
        } else {
          toast.dismiss('auth');
          toast.error('Failed to load user data');
          localStorage.removeItem('token');
          setToken(null);
        }
      } else {
        toast.error(data.message || (state === 'login' ? 'Invalid credentials' : 'Registration failed'));
      }
    } catch (error) {
      console.error('Auth error:', error);
      
      let errorMsg = '';
      
      if (!error.response) {
        errorMsg = 'Cannot connect to server. Please make sure the backend server is running on port 3000';
      } else if (error.response?.data?.message) {
        errorMsg = error.response.data.message;
      } else if (error.response?.status === 401) {
        errorMsg = state === 'login' ? 'Invalid email or password' : 'Registration failed';
      } else if (error.response?.status === 409) {
        errorMsg = 'User already exists with this email';
      } else {
        errorMsg = state === 'login' ? 'Login failed. Please check your credentials.' : 'Registration failed. Please try again.';
      }
      
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-[#242124] to-[#000000]">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 m-auto items-start p-8 py-12 w-80 sm:w-[352px] bg-white dark:bg-gray-800 rounded-lg shadow-xl">
        <p className="text-2xl font-medium m-auto dark:text-white">
          <span className="text-purple-500">User</span> {state === "login" ? "Login" : "Sign Up"}
        </p>
        
        {state === "register" && (
          <div className="w-full">
            <input 
              onChange={(e) => setName(e.target.value)} 
              value={name} 
              placeholder="Name" 
              className="border dark:border-gray-600 p-2 rounded w-full dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500" 
              required
            />
          </div>
        )}
        
        <div className="w-full">
          <input 
            onChange={(e) => setEmail(e.target.value)} 
            value={email} 
            placeholder="Email" 
            type="email" 
            className="border dark:border-gray-600 p-2 rounded w-full dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500" 
            required
          />
        </div>
        
        <div className="w-full">
          <input 
            onChange={(e) => setPassword(e.target.value)} 
            value={password} 
            placeholder="Password" 
            type="password" 
            className="border dark:border-gray-600 p-2 rounded w-full dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500" 
            required
          />
        </div>
        
        <button 
          type="submit" 
          disabled={loading}
          className="bg-purple-500 hover:bg-purple-600 text-white p-2 rounded w-full transition duration-200 disabled:opacity-50"
        >
          {loading ? 'Please wait...' : (state === "login" ? "Login" : "Sign Up")}
        </button>
        
        <p className="text-center w-full dark:text-gray-300">
          {state === "login" ? "Don't have an account? " : "Already have an account? "}
          <span 
            onClick={() => {
              setState(state === "login" ? "register" : "login");
              setName("");
              setEmail("");
              setPassword("");
            }} 
            className="text-purple-500 cursor-pointer hover:underline"
          >
            {state === "login" ? "Sign Up" : "Login"}
          </span>
        </p>
        
        {state === "register" && (
          <div className="mt-2 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <p className="text-xs text-center text-purple-600 dark:text-purple-400">
              ✨ Get 20 FREE credits on sign up! ✨
            </p>
          </div>
        )}
      </form>
    </div>
  );
};

export default Login;