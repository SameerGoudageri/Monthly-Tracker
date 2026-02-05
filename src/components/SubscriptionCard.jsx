import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, AlertCircle, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import fallbackLogo from '../assets/fallback-logo.svg';

const SubscriptionCard = ({ sub }) => {
    const navigate = useNavigate();
    const [imageError, setImageError] = useState(false);


    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
                console.log('Subscription data:', sub);
                console.log('Subscription ID:', sub.id);
                navigate(`/subscription/${sub.id || sub._id || sub.subscription_id || 'unknown'}`);
            }}
            className="flex items-center justify-between p-4 mb-4 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 cursor-pointer transition-colors"
        >
            <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-white dark:bg-gray-700 flex items-center justify-center p-2 overflow-hidden border border-gray-100 dark:border-gray-600 shadow-inner">
                    {(sub.logo_primary || sub.logo || sub.logo_url) && !imageError ? (
                        <img
                            src={sub.logo_primary || sub.logo || sub.logo_url}
                            alt={sub.name}
                            className="w-full h-full object-contain"
                            onError={() => setImageError(true)}
                        />
                    ) : (
                        <div 
                            className="w-full h-full flex items-center justify-center text-xs font-bold text-white rounded-lg"
                            style={{ 
                                background: `linear-gradient(135deg, ${sub.color || '#6366f1'}, ${sub.color ? sub.color + '88' : '#818cf8'})`
                            }}
                        >
                            {sub.name ? sub.name.substring(0, 2).toUpperCase() : 'APP'}
                        </div>
                    )}
                </div>
                <div>
                    <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100">{sub.name}</h3>
                        {sub.end_date && new Date(sub.end_date) < new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000) && (
                            <div className="flex items-center text-[10px] font-bold text-red-500 bg-red-50 dark:bg-red-900/20 px-1.5 py-0.5 rounded-full border border-red-100 dark:border-red-900/30">
                                <AlertCircle size={10} className="mr-0.5" />
                                ENDING
                            </div>
                        )}
                    </div>
                    <div className="flex flex-col">
                        <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">{sub.billing_cycle || sub.billingType}</p>
                        {/* Domain debug line - kept as small stealth text for now to help troubleshoot */}
                        {sub.domain && (
                            <p className="text-[9px] text-gray-300 dark:text-gray-600 font-mono italic">{sub.domain}</p>
                        )}
                    </div>
                </div>
            </div>
            <div className="flex items-center space-x-3">
                <span className="font-bold text-gray-900 dark:text-gray-100">₹{sub.monthly_cost || sub.monthlyCost}</span>
                <ChevronRight size={18} className="text-gray-400" />
            </div>
        </motion.div>
    );
};

export default SubscriptionCard;
