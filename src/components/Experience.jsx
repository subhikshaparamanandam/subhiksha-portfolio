import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';

const Experience = () => {
    const experiences = [
        {
            role: 'Web Content Writer',
            company: 'Code Constellation',
            duration: 'Jan 2025 - Present',
            description: 'Creating educational content, conceptualizing project ideas, and managing social media presence (Instagram/YouTube) to engage the tech community.',
            isLeft: true
        },
        {
            role: 'Technical Event Organizer',
            company: 'VECODERS',
            duration: 'Nov 2024',
            description: 'Organized \'Bug Bounty\', a technical event focusing on real-time debugging skills, fostering a competitive and learning environment for peers.',
            isLeft: false
        }
    ];

    return (
        <section id="experience" className="py-20">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="text-3xl font-bold mb-16 flex items-center">
                    <span className="text-purple-400 mr-2">02.</span> Experience
                    <span className="ml-4 h-px bg-white/20 flex-grow max-w-xs"></span>
                </h2>

                <div className="relative container mx-auto px-6 flex flex-col space-y-8">
                    <div className="absolute z-0 w-px h-full bg-white/20 left-4 md:left-1/2 transform -translate-x-1/2 md:translate-x-0"></div>

                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className={`relative z-10 flex flex-col md:flex-row items-center ${exp.isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                        >
                            <div className="flex-1 w-full md:w-1/2 hidden md:block"></div>

                            <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-purple-500 rounded-full border-4 border-[#050511]"></div>

                            <div className={`flex-1 w-full md:w-1/2 pl-12 md:pl-0 ${exp.isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                                <div className="glass-card p-6 rounded-lg hover:border-purple-500/50 transition-colors">
                                    <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
                                    <h4 className="text-lg text-cyan-400 mb-4">{exp.company}</h4>
                                    <p className="text-sm text-gray-500 mb-4 flex items-center gap-2 justify-start md:justify-end">
                                        <Calendar size={14} /> {exp.duration}
                                    </p>
                                    <p className="text-gray-300">
                                        {exp.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Experience;
