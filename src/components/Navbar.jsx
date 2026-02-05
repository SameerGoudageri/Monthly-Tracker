import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sun, Moon, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import logo from '../assets/logo.png';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { isDarkMode, toggleTheme } = useTheme();
    const navigate = useNavigate();

    if (!user) return null; // Only show on authenticated pages

    return (
        <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
            <nav className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                {/* Brand Logo & Name */}
                <Link
                    to="/dashboard"
                    className="flex items-center group"
                >
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="relative"
                    >
                        <img
                            src={logo}
                            alt="Proxima Centauri"
                            className="h-12 md:h-14 w-auto object-contain transition-all duration-300 drop-shadow-md group-hover:drop-shadow-lg"
                        />
                    </motion.div>
                </Link>

                {/* Right Side Actions */}
                <div className="flex items-center space-x-2 md:space-x-4">
                    {/* Theme Toggle */}
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={toggleTheme}
                        className="p-2 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
                        aria-label="Toggle Theme"
                    >
                        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </motion.button>

                    {/* User Profile / Logout */}
                    <div className="flex items-center space-x-3 pl-2 border-l border-gray-100 dark:border-gray-800">
                        <div className="hidden md:flex flex-col items-end">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Pilot</span>
                            <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">{user.name}</span>
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.05, x: 2 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => {
                                logout();
                                navigate('/login');
                            }}
                            className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
                        >
                            <LogOut size={18} />
                            <span className="text-sm font-bold hidden md:inline">EXIT</span>
                        </motion.button>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
