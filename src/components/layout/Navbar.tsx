import { motion } from 'framer-motion';

export default function Navbar() {
    return (
        <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6"
        >
            {/* Logo */}
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-orange relative overflow-hidden">
                    {/* Simple geometric icon representation */}
                    <div className="absolute top-0 right-0 w-4 h-4 bg-white/20 rounded-bl-full"></div>
                </div>
                <span className="font-display font-bold text-xl tracking-tight text-black">Sathio</span>
            </div>

            {/* Center Glass Pill */}
            <div className="hidden md:flex items-center gap-8 px-8 py-3 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 shadow-sm">
                <a href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">How it works</a>
                <a href="#use-cases" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">Use Cases</a>
                <a href="#pricing" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">Pricing</a>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-6">
                <a href="#login" className="text-sm font-bold text-gray-800 hover:text-black transition-colors hidden md:block">
                    Login
                </a>
                <a
                    href="#get-started"
                    className="px-6 py-2.5 rounded-full bg-gradient-to-r from-orange to-[#FF9E4A] text-white text-sm font-bold shadow-lg shadow-orange/20 hover:shadow-orange/30 hover:-translate-y-0.5 transition-all duration-300"
                >
                    Get Started
                </a>
            </div>
        </motion.nav>
    );
}
