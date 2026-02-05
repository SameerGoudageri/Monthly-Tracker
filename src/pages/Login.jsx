import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shield, Lock, Eye, EyeOff, Terminal, Cpu } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const containerVariants = {
        hidden: { opacity: 0, scale: 0.92, rotateX: 10 },
        visible: {
            opacity: 1,
            scale: 1,
            rotateX: 0,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 20,
                duration: 0.8
            }
        },
        exit: {
            opacity: 0,
            scale: 1.1,
            filter: "blur(10px)",
            transition: { duration: 0.5 }
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setIsProcessing(true);

        // Cyberpunk delay effect
        await new Promise(r => setTimeout(r, 1200));

        try {
            await login(email, password);
            setIsSuccess(true);
            setTimeout(() => navigate('/dashboard'), 800);
        } catch (err) {
            setError(err.response?.data?.detail || 'AUTHENTICATION_FAILURE: Access Denied');
            setIsProcessing(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden font-mono">

            <AnimatePresence mode="wait">
                {!isSuccess ? (
                    <motion.div
                        key="login-card"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="w-full max-w-md bg-black/60 backdrop-blur-2xl p-10 rounded-[2rem] border border-indigo-500/20 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative z-10"
                    >
                        {/* Scanning Line (Processing) */}
                        {isProcessing && (
                            <motion.div
                                initial={{ top: 0 }}
                                animate={{ top: "100%" }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                className="absolute left-0 right-0 h-[1px] bg-indigo-400 shadow-[0_0_10px_#818cf8] z-50 pointer-events-none"
                            />
                        )}

                        <div className="text-center mb-10">
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="flex justify-center mb-4 text-indigo-500"
                            >
                                <div className="p-4 bg-indigo-500/10 rounded-2xl border border-indigo-500/20 relative group">
                                    <Cpu size={32} className="group-hover:rotate-90 transition-transform duration-500" />
                                    <motion.div
                                        animate={{ scale: [1, 1.2, 1] }}
                                        transition={{ repeat: Infinity, duration: 2 }}
                                        className="absolute -top-1 -right-1 w-3 h-3 bg-indigo-500 rounded-full blur-[2px]"
                                    />
                                </div>
                            </motion.div>
                            <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">Vault Access</h2>
                            <div className="flex items-center justify-center space-x-2 mt-2">
                                <Terminal size={14} className="text-indigo-500" />
                                <p className="text-gray-500 text-[10px] uppercase tracking-[0.2em]">Secure Authentication Protocol v2.4</p>
                            </div>
                        </div>

                        <form onSubmit={handleLogin} className="space-y-6">
                            <AnimatePresence>
                                {error && (
                                    <motion.div
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: [0, -2, 2, -2, 2, 0] }}
                                        className="p-3 text-[10px] bg-red-500/10 text-red-500 rounded-xl border border-red-500/20 font-bold tracking-widest flex items-center"
                                    >
                                        <Shield size={14} className="mr-2" />
                                        {error}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="relative group">
                                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 px-1">Identity UID</label>
                                <div className="relative">
                                    <input
                                        type="email"
                                        required
                                        disabled={isProcessing}
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full px-6 py-4 rounded-xl border border-white/5 bg-white/[0.03] text-white focus:outline-none transition-all placeholder:text-white/10"
                                        placeholder="user@vault.internal"
                                    />
                                    {/* Focus Trace Animation */}
                                    <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-indigo-500 transition-all duration-500 group-focus-within:w-full shadow-[0_0_10px_#6366f1]" />
                                </div>
                            </div>

                            <div className="relative group">
                                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 px-1">Security Cipher</label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        required
                                        disabled={isProcessing}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full px-6 py-4 rounded-xl border border-white/5 bg-white/[0.03] text-white focus:outline-none transition-all placeholder:text-white/10 pr-14"
                                        placeholder="••••••••"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20 hover:text-indigo-400 transition-colors"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                    <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-indigo-500 transition-all duration-500 group-focus-within:w-full shadow-[0_0_10px_#6366f1]" />
                                </div>
                            </div>

                            <motion.button
                                type="submit"
                                disabled={isProcessing}
                                whileHover={{ scale: 1.02, backgroundColor: "rgba(99, 102, 241, 0.2)" }}
                                whileTap={{ scale: 0.96 }}
                                className={`w-full py-5 border border-indigo-500/40 text-indigo-400 rounded-xl font-black text-sm tracking-[0.3em] overflow-hidden relative group uppercase ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                <motion.div
                                    className="absolute inset-0 bg-indigo-500/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"
                                />
                                {isProcessing ? (
                                    <span className="flex items-center justify-center">
                                        <motion.span
                                            animate={{ opacity: [1, 0, 1] }}
                                            transition={{ repeat: Infinity, duration: 1 }}
                                        >
                                            INITIALIZING...
                                        </motion.span>
                                    </span>
                                ) : "Authorize Access"}
                            </motion.button>

                            <div className="flex items-center justify-center pt-4">
                                <Link
                                    to="/register"
                                    className="text-[10px] text-gray-500 hover:text-indigo-400 font-bold tracking-[0.2em] uppercase transition-colors flex items-center"
                                >
                                    <Lock size={12} className="mr-2" />
                                    Initial Registration Needed?
                                </Link>
                            </div>
                        </form>
                    </motion.div>
                ) : (
                    <motion.div
                        key="success-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col items-center space-y-4"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: [0, 1.2, 1] }}
                            className="w-20 h-20 rounded-full border-2 border-indigo-500 flex items-center justify-center shadow-[0_0_30px_#6366f1]"
                        >
                            <Shield className="text-indigo-500" size={32} />
                        </motion.div>
                        <p className="text-indigo-500 font-black tracking-[0.4em] text-sm italic">ACCESS_GRANTED</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Login;
