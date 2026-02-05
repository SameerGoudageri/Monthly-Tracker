import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
    const { isDarkMode, toggleTheme } = useTheme();

    return (
        <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="fixed top-6 right-6 p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-xl z-50 text-gray-900 dark:text-gray-100 dark:bg-gray-800/50"
        >
            {isDarkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-indigo-600" />}
        </motion.button>
    );
};

export default ThemeToggle;
