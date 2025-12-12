import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import AnimatedShaderBackground from './ui/AnimatedShaderBackground';

const Hero = () => {
    return (
        <section className="min-h-[90vh] flex flex-col justify-center items-start pt-20 relative overflow-hidden px-4 md:px-0">
            <div className="absolute inset-0 z-0">
                <AnimatedShaderBackground />
            </div>

            <motion.div
                className="relative z-10 w-full"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="text-cyan-400 font-medium tracking-wide mb-4 text-sm md:text-base">Hello, World! I am</h2>
                <h1 className="text-5xl md:text-7xl font-bold mb-6 font-['Space_Grotesk'] leading-tight">
                    Subhiksha P
                </h1>
                <h2 className="text-3xl md:text-5xl font-bold text-gray-400 mb-8 leading-tight">
                    Building Innovative Tech <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                        & Crafting Digital Narratives.
                    </span>
                </h2>

                <p className="max-w-xl text-gray-400 text-lg mb-10 leading-relaxed">
                    Aspiring Software Developer | Tech Content Writer | AI & Web Enthusiast.
                    Creating seamless digital experiences and exploring the code universe.
                </p>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
                    className="group relative px-8 py-4 bg-transparent border border-purple-500 rounded-lg overflow-hidden"
                >
                    <div className="absolute inset-0 w-0 bg-purple-600 transition-all duration-[250ms] ease-out group-hover:w-full opacity-20" />
                    <span className="relative flex items-center text-white font-medium">
                        View My Work <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                </motion.button>
            </motion.div>
        </section>
    );
};

export default Hero;
