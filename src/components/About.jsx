import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-20">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="text-3xl font-bold mb-12 flex items-center">
                    <span className="text-purple-400 mr-2">01.</span> About Me
                    <span className="ml-4 h-px bg-white/20 flex-grow max-w-xs"></span>
                </h2>

                <div className="grid md:grid-cols-3 gap-12">
                    <div className="md:col-span-2 text-gray-300 leading-relaxed text-lg space-y-4">
                        <p>
                            I am a <span className="text-cyan-400 font-medium">B.Tech IT student</span> at SRM Valliammai Engineering College with a CGPA of <span className="text-white">8.54</span>.
                            My journey involves a blend of technical logic and creative expression.
                        </p>
                        <p>
                            I have a passion for building <span className="text-purple-400">innovative tech solutions</span> and creating engaging digital content.
                            Currently, I actively contribute to <span className="text-white">Code Constellation</span> and am seeking opportunities to apply my creativity and technical skills in dynamic software development roles.
                        </p>
                        <p>
                            When I'm not coding, you can find me organizing technical events or writing about the latest trends in technology.
                        </p>
                    </div>

                    <div className="relative group">
                        <div className="absolute inset-0 bg-purple-500 rounded-lg translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300 border border-purple-500/50"></div>
                        <div className="relative bg-[#111122] rounded-lg p-6 border border-white/10 h-full flex flex-col justify-center items-center text-center">
                            <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-full mb-4 animate-pulse-slow"></div>
                            <h3 className="text-xl font-bold">Subhiksha P</h3>
                            <p className="text-sm text-gray-400 mt-2">Ready to Deploy 🚀</p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
