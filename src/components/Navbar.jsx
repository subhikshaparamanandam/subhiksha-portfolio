import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const links = ['About', 'Experience', 'Projects', 'Skills', 'Certifications', 'Contact'];

    const scrollToSection = (id) => {
        setIsOpen(false);
        const element = document.getElementById(id.toLowerCase());
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="sticky top-0 z-50 backdrop-blur-md bg-opacity-70 bg-[#050511] border-b border-white/5"
        >
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <div className="text-xl font-bold font-['Space_Grotesk'] tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
                    Subhiksha P
                </div>

                <ul className="hidden md:flex space-x-8">
                    {links.map((link) => (
                        <li key={link}>
                            <button
                                onClick={() => scrollToSection(link)}
                                className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-300 relative group"
                            >
                                {link}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-cyan-400 transition-all duration-300 group-hover:w-full" />
                            </button>
                        </li>
                    ))}
                </ul>

                <button
                    className="md:hidden text-gray-300 hover:text-white focus:outline-none"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-[#050511]/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
                    >
                        <ul className="flex flex-col p-6 space-y-4 items-center">
                            {links.map((link) => (
                                <li key={link} className="w-full text-center">
                                    <button
                                        onClick={() => scrollToSection(link)}
                                        className="text-lg font-medium text-gray-300 hover:text-purple-400 transition-colors w-full py-2"
                                    >
                                        {link}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
