import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { ChevronLeft, Calendar, CreditCard, TrendingUp, Info, Clock, Bell, RefreshCw, X } from 'lucide-react';
import { useAuth, API_URL } from '../context/AuthContext';
import fallbackLogo from '../assets/fallback-logo.svg';

const SubscriptionDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [sub, setSub] = useState(null);
    const [loading, setLoading] = useState(true);
    const [reminderSet, setReminderSet] = useState(false);
    const [imageError, setImageError] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    useEffect(() => {
        fetchSub();
    }, [id]);

    const fetchSub = async () => {
        try {
            const response = await axios.get(`${API_URL}/subscriptions/${id}`);
            setSub(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="text-center mt-20">Loading...</div>;
    if (!sub) return <div className="text-center mt-20">Not found</div>;

    // Calculate generic fields
    const startDate = new Date(sub.start_date);
    const now = new Date();
    const monthsActive = Math.max(1, (now.getFullYear() - startDate.getFullYear()) * 12 + (now.getMonth() - startDate.getMonth()));
    const totalSpent = sub.monthly_cost * monthsActive;
    
    // Calculate days remaining
    const calculateDaysRemaining = () => {
        if (!sub.end_date) return null;
        const endDate = new Date(sub.end_date);
        const diffTime = endDate - now;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };
    
    const daysRemaining = calculateDaysRemaining();

    const handleDelete = async () => {
        try {
            await axios.delete(`${API_URL}/subscriptions/${id}`);
            navigate('/dashboard'); // Navigate back to dashboard after successful delete
        } catch (err) {
            console.error('Failed to delete subscription:', err);
            // You could add a toast notification here to show error
        }
    };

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
                    {[...Array(15)].map((_, i) => (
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

                {/* Cyberpunk Scanlines */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute inset-0" style={{
                        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(6, 182, 212, 0.03) 2px, rgba(6, 182, 212, 0.03) 4px)',
                        animation: 'scanlines 8s linear infinite'
                    }}></div>
                </div>

                {/* Glitch Overlay */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent"
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />
            </div>

            <div className="relative z-10">
                <div className="flex items-center px-4 pt-8 pb-4">
                    <button onClick={() => navigate('/dashboard')} className="p-2 rounded-full bg-black/40 backdrop-blur-md shadow-sm border border-cyan-500/30 neon-border">
                        <ChevronLeft size={24} className="text-cyan-400 cyberpunk-text" />
                    </button>
                </div>

                <div className="px-6 max-w-lg mx-auto">
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center py-8">
                        <div className="w-24 h-24 rounded-3xl bg-black/40 backdrop-blur-md shadow-xl p-4 flex items-center justify-center mb-6 border border-purple-500/30">
                            {(sub.logo_primary || sub.logo || sub.logo_url) && !imageError ? (
                                <img
                                    src={sub.logo_primary || sub.logo || sub.logo_url}
                                    alt={sub.name}
                                    className="w-full h-full object-contain rounded-xl"
                                    onError={() => setImageError(true)}
                                />
                            ) : (
                                <div 
                                    className="w-full h-full flex items-center justify-center text-2xl font-bold text-white rounded-xl"
                                    style={{ 
                                        background: `linear-gradient(135deg, ${sub.color || '#6366f1'}, ${sub.color ? sub.color + '88' : '#818cf8'})`
                                    }}
                                >
                                    {sub.name ? sub.name.substring(0, 2).toUpperCase() : 'APP'}
                                </div>
                            )}
                        </div>
                        <h1 className="text-3xl font-extrabold text-cyan-400 cyberpunk-text mb-1">{sub.name}</h1>
                        <p className="text-purple-400 font-medium">{sub.billing_cycle} Billing</p>
                    </motion.div>

                    <div className="grid grid-cols-1 gap-4">
                        <InfoCard icon={<CreditCard size={20} className="text-cyan-400 cyberpunk-text" />} label="Monthly Cost" value={`₹${sub.monthly_cost}`} delay={0.1} />
                        <InfoCard icon={<Calendar size={20} className="text-purple-400 cyberpunk-text" />} label="Subscribed Since" value={startDate.toLocaleDateString()} delay={0.2} />
                        {sub.end_date && (
                            <InfoCard 
                                icon={<Clock size={20} className={daysRemaining <= 7 ? "text-red-400 cyberpunk-text" : "text-orange-400 cyberpunk-text"} />} 
                                label={daysRemaining !== null ? (daysRemaining <= 0 ? "Expired" : daysRemaining <= 7 ? "Expiring Soon" : "Expiry Date") : "Expiry Date"} 
                                value={daysRemaining !== null ? (daysRemaining <= 0 ? "Expired" : `${daysRemaining} days`) : new Date(sub.end_date).toLocaleDateString()} 
                                delay={0.25} 
                            />
                        )}
                        <InfoCard icon={<TrendingUp size={20} className="text-green-400 cyberpunk-text" />} label="Duration" value={`${monthsActive} months`} delay={0.3} />

                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-4 p-8 rounded-3xl bg-gradient-to-br from-purple-600/90 to-cyan-600/90 backdrop-blur-md text-white shadow-xl border border-purple-500/30 relative overflow-hidden">
                            {/* Cyberpunk Card Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent animate-pulse"></div>
                            <div className="relative z-10">
                                <span className="text-cyan-300 text-sm font-medium font-mono">LIFETIME_INVESTMENT</span>
                                <div className="mt-1 text-4xl font-bold font-mono cyberpunk-text text-cyan-400">₹{totalSpent}</div>

                                <div className="mt-6 flex items-center p-3 bg-white/10 rounded-2xl border border-cyan-400/30">
                                    <Info size={16} className="mr-3 opacity-60 text-cyan-300" />
                                    <p className="text-xs text-cyan-100 opacity-80 font-mono">Based on regular billing since registration.</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Action Buttons */}
                        <div className="mt-6 space-y-3">
                            {/* Set Reminder Button */}
                            <motion.button
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setReminderSet(!reminderSet)}
                                className={`w-full flex items-center justify-center p-4 rounded-2xl font-semibold transition-all neon-border ${
                                    reminderSet 
                                        ? 'bg-green-500/20 backdrop-blur-md text-green-400 border-green-400/30' 
                                        : 'bg-black/40 backdrop-blur-md text-cyan-400 border-cyan-400/30'
                                }`}
                            >
                                <Bell size={20} className="mr-3" />
                                <span className="font-mono">{reminderSet ? 'REMINDER_SET' : 'SET_REMINDER'}</span>
                            </motion.button>

                            {/* Renew and Cancel Buttons */}
                            <div className="grid grid-cols-2 gap-3">
                                <motion.button
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.55 }}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="flex items-center justify-center p-4 rounded-2xl font-semibold bg-gradient-to-r from-green-600 to-cyan-600 text-white transition-colors neon-border"
                                >
                                    <RefreshCw size={20} className="mr-2" />
                                    <span className="font-mono">RENEW</span>
                                </motion.button>
                                
                                <motion.button
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6 }}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => setShowDeleteConfirm(true)}
                                    className="flex items-center justify-center p-4 rounded-2xl font-semibold bg-gradient-to-r from-red-600 to-pink-600 text-white transition-colors neon-border"
                                >
                                    <X size={20} className="mr-2" />
                                    <span className="font-mono">DELETE</span>
                                </motion.button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Delete Confirmation Modal */}
                {showDeleteConfirm && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
                        onClick={() => setShowDeleteConfirm(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="bg-black/80 backdrop-blur-md rounded-3xl p-6 max-w-sm w-full border border-cyan-500/30 neon-border"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="text-center">
                                <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-400/30">
                                    <X size={32} className="text-red-400 cyberpunk-text" />
                                </div>
                                <h3 className="text-xl font-bold text-cyan-400 mb-2 font-mono cyberpunk-text">
                                    DELETE_SUBSCRIPTION?
                                </h3>
                                <p className="text-purple-400 mb-6 font-mono text-sm">
                                    Are you sure you want to delete <span className="font-semibold text-cyan-300">{sub.name}</span>? This action cannot be undone.
                                </p>
                                
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={() => setShowDeleteConfirm(false)}
                                        className="p-3 rounded-xl font-semibold bg-black/40 text-gray-400 border border-gray-600/30 hover:bg-gray-800/40 transition-colors font-mono"
                                    >
                                        CANCEL
                                    </button>
                                    <button
                                        onClick={handleDelete}
                                        className="p-3 rounded-xl font-semibold bg-gradient-to-r from-red-600 to-pink-600 text-white transition-colors font-mono neon-border"
                                    >
                                        DELETE
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

const InfoCard = ({ icon, label, value, delay }) => (
    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay }} className="flex items-center p-5 bg-black/40 backdrop-blur-md rounded-3xl border border-cyan-500/20 shadow-xl neon-border">
        <div className="p-3 rounded-2xl bg-purple-500/10 mr-4 border border-purple-500/30">
            {icon}
        </div>
        <div>
            <p className="text-xs text-cyan-400 uppercase font-bold tracking-widest font-mono">{label}</p>
            <p className="text-lg font-bold text-purple-300 font-mono">{value}</p>
        </div>
    </motion.div>
);

export default SubscriptionDetail;
