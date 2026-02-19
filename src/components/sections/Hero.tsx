import { motion } from 'framer-motion';
import SplineOrb from '../3d/SplineOrb';
import AnimatedBackground from '../layout/AnimatedBackground';

export default function Hero() {
    return (
        <section className="relative w-full h-screen min-h-[600px] flex items-center overflow-hidden bg-white">
            <AnimatedBackground />

            <div className="w-full max-w-[1400px] mx-auto px-10 md:px-20 h-full flex flex-col md:flex-row items-center relative z-10">

                {/* Left Side - Text */}
                {/* Left Side - Text */}
                <div className="w-full md:w-[45%] flex flex-col justify-center items-start pt-32 md:pt-0 z-20">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-black mb-4 leading-tight whitespace-nowrap">
                            Meet Sathio.
                        </h1>
                        <p className="font-body text-base md:text-lg lg:text-xl text-gray-500 font-medium leading-relaxed">
                            Your digital companion. <span className="text-orange">Clarity in the noise.</span>
                        </p>
                    </motion.div>
                </div>

                {/* Right Side - Orb */}
                <div className="w-full md:w-[55%] h-[60vh] md:h-full flex items-center justify-center z-0 translate-y-12 md:translate-y-20">
                    <SplineOrb />
                </div>

            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-orange/0 via-orange/50 to-orange/0 animate-pulse" />
            </motion.div>

        </section>
    );
}
