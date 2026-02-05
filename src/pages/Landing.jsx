import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CreditCard } from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle';

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="relative min-h-screen flex flex-col justify-between p-8 bg-gray-50 dark:bg-gray-900 transition-colors duration-300 overflow-hidden">
            <ThemeToggle />

            {/* Background Illustration */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.05] pointer-events-none">
                <CreditCard size={400} strokeWidth={1} className="text-gray-900 dark:text-gray-100" />
            </div>

            {/* Title Section */}
            <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="mt-20 text-center relative z-10"
            >
                <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100 mb-4">
                    SubTracker
                </h1>
                <p className="text-gray-500 dark:text-gray-400 text-xl max-w-xs mx-auto">
                    Take control of your monthly spending in style.
                </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="flex flex-col gap-4 mb-12 relative z-10 w-full max-w-sm mx-auto"
            >
                <motion.button
                    whileTap={{ scale: 0.95 }}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => navigate('/login')}
                    className="w-full py-5 px-8 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-200 dark:shadow-none"
                >
                    Log In
                </motion.button>

                <motion.button
                    whileTap={{ scale: 0.95 }}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => navigate('/register')}
                    className="w-full py-5 px-8 bg-white dark:bg-gray-800 text-indigo-600 dark:text-indigo-400 rounded-2xl font-bold text-lg border border-indigo-100 dark:border-gray-700 shadow-sm"
                >
                    Register
                </motion.button>
            </motion.div>
        </div>
    );
};

export default Landing;
