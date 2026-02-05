import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X, BellRing } from 'lucide-react';

const NotificationToast = ({ notifications, onClose }) => {
    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] w-full max-w-sm px-4">
            <AnimatePresence>
                {notifications.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        className="bg-white dark:bg-gray-800 rounded-[2rem] shadow-2xl border border-red-100 dark:border-red-900/30 p-5 overflow-hidden relative"
                    >
                        {/* Decorative Background Blob */}
                        <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/10 rounded-full -mr-10 -mt-10 blur-2xl" />

                        <div className="flex items-start space-x-4 relative z-10">
                            <div className="p-3 bg-red-50 dark:bg-red-900/40 rounded-2xl text-red-500">
                                <BellRing size={24} className="animate-bounce" />
                            </div>

                            <div className="flex-1">
                                <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-1">Attention Required</h3>
                                <div className="space-y-2">
                                    {notifications.map((notif, idx) => (
                                        <p key={idx} className="text-sm text-gray-500 dark:text-gray-400 leading-tight">
                                            Your <span className="font-bold text-red-500">{notif.name}</span> subscription is ending soon. Please renew to avoid cancellation.
                                        </p>
                                    ))}
                                </div>
                            </div>

                            <button
                                onClick={onClose}
                                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                            >
                                <X size={20} className="text-gray-400" />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default NotificationToast;
