import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { useAuth, API_URL } from '../context/AuthContext';
import SubscriptionCard from '../components/SubscriptionCard';
import SpendingChart from '../components/SpendingChart';
import { Plus, Lightbulb, TrendingUp, Zap } from 'lucide-react';
import NotificationToast from '../components/NotificationToast';



const Dashboard = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [subscriptions, setSubscriptions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        fetchSubscriptions();
    }, []);

    const checkNotifications = (subs) => {
        const soon = subs.filter(sub => {
            if (!sub.end_date) return false;
            const endDate = new Date(sub.end_date);
            const now = new Date();
            const diffDays = Math.ceil((endDate - now) / (1000 * 60 * 60 * 24));
            return diffDays >= 0 && diffDays <= 3; // Notify for next 3 days
        });
        setNotifications(soon);
    };

    const fetchSubscriptions = async () => {
        try {
            const response = await axios.get(`${API_URL}/subscriptions/`);
            setSubscriptions(response.data);
            checkNotifications(response.data);
        } catch (err) {
            console.error("Failed to fetch subs", err);
        } finally {
            setLoading(false);
        }
    };

    const totalMonthlySpending = subscriptions.reduce((acc, sub) => acc + sub.monthly_cost, 0);

    // Generate onboarding steps based on subscription state
    const getOnboardingSteps = () => {
        const steps = [];
        if (subscriptions.length === 0) {
            steps.push({ 
                number: 1, 
                title: "Add Your First Subscription", 
                description: "Track Netflix, Spotify, and more",
                completed: false,
                color: "text-blue-400"
            });
            steps.push({ 
                number: 2, 
                title: "Set Renewal Reminders", 
                description: "Never miss a payment deadline",
                completed: false,
                color: "text-purple-400"
            });
            steps.push({ 
                number: 3, 
                title: "View Spending Analytics", 
                description: "Track your monthly expenses",
                completed: false,
                color: "text-indigo-400"
            });
        } else if (subscriptions.length < 3) {
            steps.push({ 
                number: 1, 
                title: "Add More Subscriptions", 
                description: "Complete your subscription overview",
                completed: true,
                color: "text-green-400"
            });
            steps.push({ 
                number: 2, 
                title: "Set Renewal Reminders", 
                description: "Configure alerts for upcoming payments",
                completed: false,
                color: "text-purple-400"
            });
            steps.push({ 
                number: 3, 
                title: "Analyze Spending Trends", 
                description: "Use the chart to optimize costs",
                completed: false,
                color: "text-indigo-400"
            });
        } else {
            steps.push({ 
                number: 1, 
                title: "All Subscriptions Added", 
                description: "You're tracking {subscriptions.length} services",
                completed: true,
                color: "text-green-400"
            });
            steps.push({ 
                number: 2, 
                title: "Reminders Configured", 
                description: "Stay on top of renewals",
                completed: false,
                color: "text-purple-400"
            });
            steps.push({ 
                number: 3, 
                title: "Analytics Active", 
                description: "Monitor your spending patterns",
                completed: false,
                color: "text-indigo-400"
            });
        }
        return steps;
    };

    const onboardingSteps = getOnboardingSteps();

    return (
        <div className="min-h-screen bg-black relative overflow-hidden">
            {/* Cyberpunk Background Elements */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Neon Grid */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `
                            linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)
                        `,
                        backgroundSize: '50px 50px',
                        animation: 'grid-move 20s linear infinite'
                    }}></div>
                </div>

                {/* Digital Rain Effect */}
                <div className="absolute inset-0">
                    {[...Array(20)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute text-green-400 text-xs font-mono opacity-30"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `-20px`,
                                textShadow: '0 0 8px #10b981'
                            }}
                            animate={{
                                y: [0, window.innerHeight + 100],
                                opacity: [0, 0.8, 0]
                            }}
                            transition={{
                                duration: 8 + Math.random() * 12,
                                repeat: Infinity,
                                delay: Math.random() * 10,
                                ease: 'linear'
                            }}
                        >
                            {Array.from({length: 20}, () => String.fromCharCode(65 + Math.floor(Math.random() * 26))).join('')}
                        </motion.div>
                    ))}
                </div>

                {/* Floating Hexagons */}
                <motion.svg
                    className="absolute left-10 top-20 w-32 h-32 opacity-40"
                    viewBox="0 0 100 100"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                >
                    <polygon
                        points="50,5 90,25 90,75 50,95 10,75 10,25"
                        fill="none"
                        stroke="#06b6d4"
                        strokeWidth="2"
                        filter="url(#neon-glow)"
                    />
                </motion.svg>

                <motion.svg
                    className="absolute right-20 bottom-40 w-40 h-40 opacity-30"
                    viewBox="0 0 100 100"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                >
                    <polygon
                        points="50,5 90,25 90,75 50,95 10,75 10,25"
                        fill="none"
                        stroke="#8b5cf6"
                        strokeWidth="2"
                        filter="url(#neon-glow)"
                    />
                </motion.svg>

                {/* Circuit Lines */}
                <svg className="absolute inset-0 w-full h-full opacity-20">
                    <defs>
                        <filter id="neon-glow">
                            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                            <feMerge>
                                <feMergeNode in="coloredBlur"/>
                                <feMergeNode in="SourceGraphic"/>
                            </feMerge>
                        </filter>
                    </defs>
                    <motion.path
                        d="M 100 100 L 300 100 L 300 200 L 500 200"
                        stroke="#10b981"
                        strokeWidth="2"
                        fill="none"
                        filter="url(#neon-glow)"
                        animate={{ pathLength: [0, 1] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.path
                        d="M 600 50 L 600 300 L 800 300"
                        stroke="#06b6d4"
                        strokeWidth="2"
                        fill="none"
                        filter="url(#neon-glow)"
                        animate={{ pathLength: [0, 1] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    />
                </svg>

                {/* Glitch Overlay */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent"
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/5 to-transparent"
                    animate={{ x: ['100%', '-100%'] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                />
            </div>

            {/* Cyberpunk Scanlines */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0" style={{
                    background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(6, 182, 212, 0.03) 2px, rgba(6, 182, 212, 0.03) 4px)',
                    animation: 'scanlines 8s linear infinite'
                }}></div>
            </div>

            {/* Main Content Container */}
            <div className="relative z-10 flex">
                {/* Left Side Guided Onboarding Rail */}
                <div className="w-72 p-6">
                    <div className="relative">
                        {/* Vertical connecting line */}
                        <div className="absolute left-6 top-8 bottom-8 w-px bg-gradient-to-b from-blue-500/20 via-purple-500/20 to-indigo-500/20"></div>
                        
                        {/* Onboarding Steps */}
                        <div className="space-y-8">
                            {onboardingSteps.map((step, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.8 + index * 0.15 }}
                                    className="relative"
                                >
                                    {/* Step number circle */}
                                    <div className="flex items-start space-x-4">
                                        <div className="relative z-10">
                                            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 border ${
                                                step.completed 
                                                    ? 'bg-gradient-to-br from-green-500/20 to-green-600/20 border-green-500/30 shadow-lg shadow-green-500/20' 
                                                    : 'bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-gray-700/50 shadow-lg shadow-purple-500/10'
                                            }`}>
                                                {step.completed ? (
                                                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                    </svg>
                                                ) : (
                                                    <span className={step.color}>{step.number}</span>
                                                )}
                                            </div>
                                        </div>
                                        
                                        {/* Step content */}
                                        <div className="flex-1 pt-2">
                                            <h4 className={`text-sm font-semibold mb-1 transition-colors ${
                                                step.completed ? 'text-gray-400' : 'text-gray-200'
                                            }`}>
                                                {step.title}
                                            </h4>
                                            <p className="text-xs text-gray-500 leading-relaxed">
                                                {step.description}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Center Content (Unchanged) */}
                <div className="flex-1 max-w-2xl mx-auto px-6">
                    <NotificationToast notifications={notifications} onClose={() => setNotifications([])} />

                    <div className="relative px-6 pt-12 pb-8 max-w-lg mx-auto overflow-hidden">
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-1">
                                Hey {user?.name}
                            </h1>
                            <p className="text-gray-500 dark:text-gray-400">Your spending overview</p>
                        </motion.div>
                    </div>

                    <div className="px-6 space-y-8 max-w-lg mx-auto">
                        {/* Spending Card */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="bg-gradient-to-br from-purple-600/90 to-cyan-600/90 backdrop-blur-md p-8 rounded-[2rem] shadow-2xl text-white border border-purple-500/30 relative overflow-hidden"
                        >
                            {/* Cyberpunk Card Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent animate-pulse"></div>
                            <div className="relative z-10">
                                <span className="text-cyan-300 text-sm opacity-90 uppercase tracking-wider font-mono">MONTHLY_TOTAL</span>
                                <div className="mt-2 text-4xl font-extrabold font-mono cyberpunk-text text-cyan-400">
                                    ₹{totalMonthlySpending.toLocaleString()}
                                </div>
                            </div>
                        </motion.div>

                        {/* Analytics Chart */}
                        {subscriptions.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="bg-black/40 backdrop-blur-md p-6 rounded-[2rem] shadow-xl border border-cyan-500/20 relative overflow-hidden"
                            >
                                {/* Cyberpunk Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-500/5"></div>
                                <div className="relative z-10">
                                    <h3 className="text-sm font-bold text-cyan-400 mb-4 uppercase tracking-tighter font-mono cyberpunk-text">COST_ANALYSIS</h3>
                                    <SpendingChart subscriptions={subscriptions} />
                                </div>
                            </motion.div>
                        )}

                        {/* Subscription List */}
                        <div className="pb-10">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-xl font-bold text-cyan-400 font-mono cyberpunk-text">SUBSCRIPTIONS</h2>
                                {subscriptions.length > 0 && (
                                    <motion.button
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={() => navigate('/add-subscription')}
                                        className="p-2 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-xl shadow-lg shadow-purple-500/30 border border-cyan-400/30 neon-border"
                                    >
                                        <Plus size={20} />
                                    </motion.button>
                                )}
                            </div>
                            {loading ? (
                                <div className="text-center py-10 text-cyan-400 font-mono animate-pulse cyberpunk-text">LOADING_DATA...</div>
                            ) : subscriptions.length === 0 ? (
                                <div className="text-center py-10 bg-black/40 backdrop-blur-md rounded-3xl border border-cyan-500/20 neon-border">
                                    <p className="text-cyan-400 font-mono">NO_SUBSCRIPTIONS_FOUND</p>
                                    <button
                                        onClick={() => navigate('/add-subscription')}
                                        className="mt-2 text-purple-400 font-bold hover:text-purple-300 transition-colors font-mono cyberpunk-text"
                                    >
                                        + ADD_FIRST
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {subscriptions.map((sub) => (
                                        <SubscriptionCard
                                            key={sub.id}
                                            sub={sub}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Side Empty Space - No UI Components */}
                <div className="w-80"></div>
            </div>
        </div>
    );
};

export default Dashboard;
