import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Save, Globe, Sparkles } from 'lucide-react';
import { API_URL } from '../context/AuthContext';
import fallbackLogo from '../assets/fallback-logo.svg';

// Simple debounce helper to avoid extra dependencies
const useDebounce = (callback, delay) => {
    const timeoutRef = useRef(null);
    return useCallback((...args) => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => callback(...args), delay);
    }, [callback, delay]);
};

const AddSubscription = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [detecting, setDetecting] = useState(false);
    const [recognition, setRecognition] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        monthly_cost: '',
        billing_cycle: 'Monthly',
        start_date: new Date().toISOString().split('T')[0],
        end_date: ''
    });

    const fetchRecognition = async (name) => {
        if (!name || name.length < 2) {
            setRecognition(null);
            return;
        }
        setDetecting(true);
        try {
            const response = await axios.get(`${API_URL}/subscriptions/recognize`, {
                params: { name }
            });
            setRecognition(response.data);
        } catch (err) {
            console.error("Recognition failed", err);
        } finally {
            setDetecting(false);
        }
    };

    const debouncedRecognize = useDebounce(fetchRecognition, 500);

    useEffect(() => {
        debouncedRecognize(formData.name);
    }, [formData.name, debouncedRecognize]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post(`${API_URL}/subscriptions/smart-add`, {
                name: formData.name,
                monthly_cost: parseFloat(formData.monthly_cost),
                billing_cycle: formData.billing_cycle,
                start_date: new Date(formData.start_date).toISOString(),
                end_date: formData.end_date ? new Date(formData.end_date).toISOString() : null
            });
            navigate('/dashboard');
        } catch (err) {
            console.error("Failed to create subscription", err);
            alert("Error creating subscription.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 pb-10 relative overflow-hidden">

            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl opacity-50" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl opacity-20" />

            <div className="relative z-10 flex items-center px-4 pt-12 pb-6 max-w-lg mx-auto">
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => navigate('/dashboard')}
                    className="p-3 rounded-2xl bg-white dark:bg-gray-800 shadow-xl border border-gray-100 dark:border-gray-700 text-gray-900 dark:text-gray-100"
                >
                    <ChevronLeft size={24} />
                </motion.button>
                <div className="ml-5">
                    <div className="flex items-center space-x-2">
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 italic tracking-tighter">SMART VAULT</h1>
                        <Sparkles size={18} className="text-indigo-500 animate-pulse" />
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">Automated app recognition active</p>
                </div>
            </div>

            <div className="px-6 max-w-lg mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl p-8 rounded-[2.5rem] shadow-2xl border border-white/20 dark:border-gray-700"
                >
                    {/* Live Logo Preview Section */}
                    <div className="flex flex-col items-center mb-8">
                        <div className="relative">
                            <AnimatePresence mode="wait">
                                {detecting ? (
                                    <motion.div
                                        key="shimmer"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="w-20 h-20 rounded-3xl bg-gray-100 dark:bg-gray-700 animate-pulse flex items-center justify-center"
                                    >
                                        <Globe className="text-gray-300 dark:text-gray-600 animate-spin" size={32} />
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key={recognition ? recognition.logo_url : 'default'}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="w-20 h-20 rounded-3xl bg-white dark:bg-gray-700 p-3 shadow-xl flex items-center justify-center border border-gray-100 dark:border-gray-600"
                                    >
                                        {recognition ? (
                                            <img
                                                src={recognition.logo_primary || recognition.logo_url}
                                                alt="Preview"
                                                className="w-full h-full object-contain rounded-xl"
                                                onError={(e) => {
                                                    if (e.target.src === recognition.logo_primary || e.target.src === recognition.logo_url) {
                                                        e.target.src = recognition.logo_fallback || `https://ui-avatars.com/api/?name=${formData.name}&background=random&color=fff`;
                                                    } else if (e.target.src === recognition.logo_fallback) {
                                                        e.target.src = fallbackLogo;
                                                    }
                                                }}
                                            />
                                        ) : (
                                            <Globe className="text-gray-200 dark:text-gray-600" size={32} />
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                        {recognition && (
                            <motion.p
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-3 text-xs font-bold text-indigo-500 uppercase tracking-widest"
                            >
                                {recognition.domain}
                            </motion.p>
                        )}
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 px-1">App Name</label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full px-6 py-4 rounded-2xl border border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                placeholder="e.g. Netflix"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 px-1">Cost (₹)</label>
                                <input
                                    type="number"
                                    required
                                    value={formData.monthly_cost}
                                    onChange={(e) => setFormData({ ...formData, monthly_cost: e.target.value })}
                                    className="w-full px-6 py-4 rounded-2xl border border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                    placeholder="0"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 px-1">Billing</label>
                                <select
                                    value={formData.billing_cycle}
                                    onChange={(e) => setFormData({ ...formData, billing_cycle: e.target.value })}
                                    className="w-full px-6 py-[1.1rem] rounded-2xl border border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none"
                                >
                                    <option>Monthly</option>
                                    <option>Yearly</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 px-1">Engagement Date</label>
                            <input
                                type="date"
                                required
                                value={formData.start_date}
                                onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                                className="w-full px-6 py-4 rounded-2xl border border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 outline-none"
                            />
                        </div>

                        <motion.button
                            type="submit"
                            disabled={loading || detecting}
                            whileHover={{ scale: 1.02, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-500/30 flex items-center justify-center space-x-3 mt-4 disabled:opacity-50"
                        >
                            {loading ? (
                                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
                            ) : <Save size={20} />}
                            <span>{loading ? 'STORING...' : 'ADD TO VAULT'}</span>
                        </motion.button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default AddSubscription;
