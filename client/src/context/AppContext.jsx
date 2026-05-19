import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyChats, dummyUserData } from "../assets/assets";

const AppContext = createContext(null);

export const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [chats, setchats] = useState([]);
  const [selectedchat, setselectedchat] = useState(null);
  const [Theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  /* const fetchUser = async() => {
    setUser(dummyUserData)
  }

  const fetchUsersChats = async() => {
    setchats(dummyUserData)
    setselectedchat(dummyChats[0])
  } */

  useEffect(() => {
    if (Theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', Theme);
  }, [Theme]);

  const value = {
    user,
    setUser,
    chats,
    setchats,
    selectedchat,
    setselectedchat,
    Theme,
    setTheme,
    navigate,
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
    throw new Error('useAppContext must be used within AppContextProvider');
  }
  return context;
};
