import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus, Mail, ShieldCheck, Fingerprint, Activity, Zap } from 'lucide-react';

const Register = () => {
    const navigate = useNavigate();
    const { register } = useAuth();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        setIsProcessing(true);

        // Progress bar simulation
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 5;
            });
        }, 100);

        try {
            await register(name, email, password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.detail || 'REGISTRATION_ERROR: Link Denied');
            setIsProcessing(false);
            setProgress(0);
        }
    };

    const containerVariants = {
        hidden: { opacity: 0, scale: 0.95, y: 20 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 25,
                stiffness: 120,
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -10 },
        visible: { opacity: 1, x: 0 }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden font-mono">

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="w-full max-w-md bg-black/60 backdrop-blur-3xl p-10 rounded-[2.5rem] border border-emerald-500/20 shadow-[0_0_50px_rgba(34,197,94,0.1)] relative z-10"
            >
                {/* Processing Overlay */}
                <AnimatePresence>
                    {isProcessing && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/80 backdrop-blur-md z-50 rounded-[2.5rem] flex flex-col items-center justify-center p-12 overflow-hidden"
                        >
                            <div className="relative mb-8">
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                                    className="w-24 h-24 border-2 border-emerald-500/20 rounded-full flex items-center justify-center relative"
                                >
                                    <Fingerprint size={48} className="text-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
                                    <motion.div
                                        animate={{ height: ["0%", "100%", "0%"] }}
                                        transition={{ repeat: Infinity, duration: 2 }}
                                        className="absolute inset-0 bg-emerald-500/10 z-0"
                                    />
                                </motion.div>
                            </div>

                            <p className="text-emerald-500 text-[10px] uppercase font-black tracking-[0.4em] mb-4">Initializing Identity</p>

                            <div className="w-full bg-emerald-950/40 h-[2px] rounded-full overflow-hidden relative border border-emerald-900/20">
                                <motion.div
                                    className="absolute inset-y-0 left-0 bg-emerald-500 shadow-[0_0_10px_#10b981]"
                                    initial={{ width: "0%" }}
                                    animate={{ width: `${progress}%` }}
                                />
                                <motion.div
                                    animate={{ left: ["-10%", "110%"] }}
                                    transition={{ repeat: Infinity, duration: 1.5 }}
                                    className="absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12"
                                />
                            </div>

                            <p className="mt-4 text-[10px] text-gray-500 font-bold uppercase tracking-widest leading-relaxed text-center">
                                Encrypting Bio-Link... <br />
                                <span className="text-emerald-500/60 font-mono">Status: {progress}% Complete</span>
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="text-center mb-10">
                    <motion.div variants={itemVariants} className="flex justify-center mb-4 text-emerald-500">
                        <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 relative">
                            <UserPlus size={32} />
                            <motion.div
                                animate={{ opacity: [0.2, 1, 0.2] }}
                                transition={{ repeat: Infinity, duration: 1 }}
                                className="absolute -top-1 -left-1 text-[8px] font-black"
                            >
                                REC
                            </motion.div>
                        </div>
                    </motion.div>
                    <motion.h2 variants={itemVariants} className="text-3xl font-black text-white italic tracking-tighter uppercase leading-none">Create Link</motion.h2>
                    <motion.p variants={itemVariants} className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mt-2">Identity Matrix v4.0</motion.p>
                </div>

                <form onSubmit={handleRegister} className="space-y-4">
                    <AnimatePresence>
                        {error && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                className="p-3 text-[10px] bg-red-500/10 text-red-500 rounded-xl border border-red-500/20 font-bold tracking-widest uppercase text-center"
                            >
                                {error}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <motion.div variants={itemVariants} className="space-y-1 group">
                        <label className="block text-[8px] font-bold text-gray-600 uppercase tracking-widest px-1 flex items-center">
                            <Activity size={10} className="mr-1 text-emerald-500" /> Bio-Metric Name
                        </label>
                        <div className="relative">
                            <input
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-5 py-3 rounded-xl border border-white/5 bg-white/[0.02] text-white focus:outline-none focus:border-emerald-500/40 transition-all text-xs"
                                placeholder="IDENT_ALPHA"
                            />
                            <div className="absolute top-0 right-0 h-full w-[1px] bg-emerald-500/20 hidden group-focus-within:block" />
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="space-y-1 group">
                        <label className="block text-[8px] font-bold text-gray-600 uppercase tracking-widest px-1 flex items-center">
                            <Mail size={10} className="mr-1 text-emerald-500" /> Comm-Link (Email)
                        </label>
                        <div className="relative">
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-5 py-3 rounded-xl border border-white/5 bg-white/[0.02] text-white focus:outline-none focus:border-emerald-500/40 transition-all text-xs"
                                placeholder="UID@VAULT"
                            />
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="space-y-1 group">
                        <label className="block text-[8px] font-bold text-gray-600 uppercase tracking-widest px-1 flex items-center">
                            <ShieldCheck size={10} className="mr-1 text-emerald-500" /> Master Key
                        </label>
                        <div className="relative">
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-5 py-3 rounded-xl border border-white/5 bg-white/[0.02] text-white focus:outline-none focus:border-emerald-500/40 transition-all text-xs"
                                placeholder="••••••••"
                            />
                        </div>
                    </motion.div>

                    <motion.button
                        variants={itemVariants}
                        type="submit"
                        disabled={isProcessing}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-4 bg-emerald-500 text-black rounded-xl font-black text-xs tracking-[0.4em] shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] transition-all flex items-center justify-center space-x-2 mt-6 uppercase"
                    >
                        <Zap size={14} fill="black" />
                        <span>Initialize Profile</span>
                    </motion.button>

                    <motion.p variants={itemVariants} className="text-center text-[10px] text-gray-600 mt-6 tracking-widest uppercase">
                        Already in matrix? <Link to="/login" className="text-emerald-500 font-black hover:glow-green transition-all">Relink Entry</Link>
                    </motion.p>
                </form>
            </motion.div>
        </div>
    );
};

export default Register;
