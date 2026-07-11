import { useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar.jsx'
import ChatBox from './components/ChatBox.jsx'
import Credits from './pages/Credits.jsx'
import Community from './pages/Community.jsx'
import Loading from './pages/Loading.jsx'
import Login from './pages/Login.jsx'
import { useAppContext } from './context/AppContext.jsx'
import { Toaster } from 'react-hot-toast'

const App = () => {
    const { user, loadingUser, theme } = useAppContext()
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const location = useLocation()

    if (loadingUser) {
        return <Loading />
    }
    
    if (!user) {
        return <Login />
    }

    return (
        <div className={`${theme === 'dark' ? 'dark' : ''}`}>
            <Toaster position="top-right" />
            
            {!isMenuOpen && (
                <button 
                    onClick={() => setIsMenuOpen(true)} 
                    className="fixed top-3 left-3 z-30 md:hidden bg-purple-500 text-white p-2 rounded-lg shadow-lg"
                >
                    ☰
                </button>
            )}
            
            <div className='bg-gradient-to-b from-[#242124] to-[#000000] dark:from-[#242124] dark:to-[#000000] min-h-screen'>
                <div className='flex h-screen w-screen overflow-hidden'>
                    <Sidebar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
                    <div className='flex-1 overflow-auto'>
                        <Routes>
                            <Route path='/' element={<ChatBox />} />
                            <Route path='/credits' element={<Credits />} />
                            <Route path='/community' element={<Community />} />
                        </Routes>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default App;