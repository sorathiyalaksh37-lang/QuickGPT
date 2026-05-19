import { useState } from "react";
import { useAppContext } from "../context/AppContext";
import React from 'react';

const Login = () => {
  const [state, setState] = useState("login"); // "login" or "signup"
  const { setUser } = useAppContext();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Your login/signup logic here
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="w-full max-w-md p-8">
        {/* Form Container */}
        <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-gray-700">
          {/* Title */}
          <h1 className="text-white text-3xl font-bold text-center mb-2">
            {state === "login" ? "Welcome Back" : "Create Account"}
          </h1>
          <p className="text-gray-400 text-sm text-center mb-8">
            {state === "login" 
              ? "Please sign in to continue" 
              : "Please sign up to get started"}
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name field - only show for signup */}
            {state === "signup" && (
              <div className="flex items-center w-full bg-gray-800 border border-gray-700 rounded-full overflow-hidden px-6 gap-2 focus-within:border-purple-500 transition-colors">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="16" 
                  height="16" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  className="text-gray-400"
                  strokeWidth="2"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <input 
                  type="text" 
                  name="name" 
                  placeholder="Full Name" 
                  className="w-full bg-transparent py-3 text-white placeholder-gray-500 focus:outline-none"
                  required
                />
              </div>
            )}

            {/* Email field */}
            <div className="flex items-center w-full bg-gray-800 border border-gray-700 rounded-full overflow-hidden px-6 gap-2 focus-within:border-purple-500 transition-colors">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                className="text-gray-400"
                strokeWidth="2"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <input 
                type="email" 
                name="email" 
                placeholder="Email Address" 
                className="w-full bg-transparent py-3 text-white placeholder-gray-500 focus:outline-none"
                required
              />
            </div>

            {/* Password field */}
            <div className="flex items-center w-full bg-gray-800 border border-gray-700 rounded-full overflow-hidden px-6 gap-2 focus-within:border-purple-500 transition-colors">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                className="text-gray-400"
                strokeWidth="2"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <input 
                type="password" 
                name="password" 
                placeholder="Password" 
                className="w-full bg-transparent py-3 text-white placeholder-gray-500 focus:outline-none"
                required
              />
            </div>

            {/* Forgot password - only for login */}
            {state === "login" && (
              <div className="text-right">
                <button 
                  type="button"
                  className="text-sm text-purple-400 hover:text-purple-300 transition"
                >
                  Forgot password?
                </button>
              </div>
            )}

            {/* Submit Button */}
            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-purple-500 text-white py-3 rounded-full font-semibold hover:from-purple-500 hover:to-purple-400 transition-all transform hover:scale-[1.02] mt-6"
            >
              {state === "login" ? "Sign In" : "Sign Up"}
            </button>
          </form>

          {/* Toggle between Login and Signup */}
          <div className="text-center mt-6">
            <p className="text-gray-400 text-sm">
              {state === "login" 
                ? "Don't have an account? " 
                : "Already have an account? "}
              <button
                type="button"
                onClick={() => setState(state === "login" ? "signup" : "login")}
                className="text-purple-400 hover:text-purple-300 font-semibold transition"
              >
                {state === "login" ? "Sign up" : "Sign in"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;