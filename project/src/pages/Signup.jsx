/**
 * Signup Page
 * 
 * Glassmorphism signup form with Appwrite account creation,
 * success animation, and error handling.
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { UserPlus, Mail, Lock, User, AlertCircle, Gauge, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validation
        if (!name || !email || !password) {
            setError('Please fill in all fields.');
            return;
        }
        if (password.length < 8) {
            setError('Password must be at least 8 characters long.');
            return;
        }

        setLoading(true);
        const result = await signup(name, email, password);

        if (result.success) {
            setSuccess(true);
            // Redirect after success animation
            setTimeout(() => {
                navigate('/dashboard');
            }, 2000);
        } else {
            setError(result.error || 'Signup failed. Please try again.');
        }
        setLoading(false);
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center px-4 py-24">
            {/* Background accents */}
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-apex-red/5 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-apex-cyan/5 rounded-full blur-3xl" />

            <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-md"
            >
                <div className="glass-strong rounded-2xl p-8 neon-border relative overflow-hidden">
                    {/* Top accent */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-apex-red via-apex-orange to-apex-red" />

                    {/* Grid background */}
                    <div className="absolute inset-0 opacity-[0.02]"
                        style={{
                            backgroundImage: 'linear-gradient(rgba(255,26,26,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,26,26,0.5) 1px, transparent 1px)',
                            backgroundSize: '30px 30px',
                        }}
                    />

                    <div className="relative z-10">
                        <AnimatePresence mode="wait">
                            {success ? (
                                /* Success State */
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="text-center py-8"
                                >
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: 'spring', bounce: 0.5 }}
                                        className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/10 border border-green-500/30 mb-6"
                                    >
                                        <CheckCircle2 className="w-10 h-10 text-green-400" />
                                    </motion.div>
                                    <h2 className="font-orbitron text-2xl font-black text-white mb-2">
                                        Welcome to ApexGrid!
                                    </h2>
                                    <p className="text-apex-gray font-inter">
                                        Account created successfully. Redirecting to dashboard...
                                    </p>
                                    <div className="mt-4">
                                        <div className="w-8 h-8 border-2 border-green-400/30 border-t-green-400 rounded-full animate-spin mx-auto" />
                                    </div>
                                </motion.div>
                            ) : (
                                /* Form State */
                                <motion.div key="form" exit={{ opacity: 0, y: -20 }}>
                                    {/* Header */}
                                    <div className="text-center mb-8">
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ delay: 0.2, type: 'spring' }}
                                            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl glass neon-border mb-4"
                                        >
                                            <Gauge className="w-8 h-8 text-apex-red" />
                                        </motion.div>
                                        <h1 className="font-orbitron text-2xl font-black text-white mb-1">Join ApexGrid</h1>
                                        <p className="text-apex-gray text-sm font-inter">Create your racing account</p>
                                    </div>

                                    {/* Error Message */}
                                    {error && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20 mb-6"
                                        >
                                            <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                                            <p className="text-red-400 text-sm">{error}</p>
                                        </motion.div>
                                    )}

                                    {/* Form */}
                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        {/* Name */}
                                        <div>
                                            <label className="block text-apex-gray text-xs font-rajdhani uppercase tracking-wider mb-2">
                                                Full Name
                                            </label>
                                            <div className="relative">
                                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-apex-gray" />
                                                <input
                                                    type="text"
                                                    value={name}
                                                    onChange={(e) => setName(e.target.value)}
                                                    placeholder="Your full name"
                                                    className="w-full pl-12 pr-4 py-3.5 rounded-xl glass border border-apex-border/30 focus:border-apex-red/50 focus:outline-none text-white font-inter placeholder:text-apex-gray/50 transition-colors"
                                                />
                                            </div>
                                        </div>

                                        {/* Email */}
                                        <div>
                                            <label className="block text-apex-gray text-xs font-rajdhani uppercase tracking-wider mb-2">
                                                Email Address
                                            </label>
                                            <div className="relative">
                                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-apex-gray" />
                                                <input
                                                    type="email"
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    placeholder="your@email.com"
                                                    className="w-full pl-12 pr-4 py-3.5 rounded-xl glass border border-apex-border/30 focus:border-apex-red/50 focus:outline-none text-white font-inter placeholder:text-apex-gray/50 transition-colors"
                                                />
                                            </div>
                                        </div>

                                        {/* Password */}
                                        <div>
                                            <label className="block text-apex-gray text-xs font-rajdhani uppercase tracking-wider mb-2">
                                                Password
                                            </label>
                                            <div className="relative">
                                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-apex-gray" />
                                                <input
                                                    type={showPassword ? 'text' : 'password'}
                                                    value={password}
                                                    onChange={(e) => setPassword(e.target.value)}
                                                    placeholder="Min. 8 characters"
                                                    className="w-full pl-12 pr-12 py-3.5 rounded-xl glass border border-apex-border/30 focus:border-apex-red/50 focus:outline-none text-white font-inter placeholder:text-apex-gray/50 transition-colors"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-apex-gray hover:text-white transition-colors cursor-pointer"
                                                >
                                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                                </button>
                                            </div>
                                            <p className="text-apex-gray/50 text-xs mt-1.5 font-inter">
                                                Must be at least 8 characters
                                            </p>
                                        </div>

                                        {/* Submit */}
                                        <motion.button
                                            type="submit"
                                            disabled={loading}
                                            whileHover={{ scale: loading ? 1 : 1.02 }}
                                            whileTap={{ scale: loading ? 1 : 0.98 }}
                                            className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-apex-red to-apex-red-dark font-orbitron font-bold text-white shadow-lg shadow-apex-red/20 hover:shadow-apex-red/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                                        >
                                            {loading ? (
                                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            ) : (
                                                <>
                                                    <UserPlus className="w-5 h-5" />
                                                    Create Account
                                                </>
                                            )}
                                        </motion.button>
                                    </form>

                                    {/* Footer */}
                                    <div className="mt-6 text-center">
                                        <p className="text-apex-gray text-sm">
                                            Already have an account?{' '}
                                            <Link to="/login" className="text-apex-red hover:text-apex-orange font-semibold transition-colors">
                                                Sign In
                                            </Link>
                                        </p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Signup;
