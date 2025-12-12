import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
    const categories = [
        {
            title: 'Languages',
            skills: ['Python', 'Java', 'SQL', 'JavaScript', 'HTML/CSS']
        },
        {
            title: 'Technologies',
            skills: ['React', 'Git/GitHub', 'AI Agents', 'Oracle VirtualBox', 'Networking']
        },
        {
            title: 'Soft Skills',
            skills: ['Content Writing', 'Event Organization', 'Problem Solving', 'Team Leadership']
        }
    ];

    return (
        <section id="skills" className="py-20">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="text-3xl font-bold mb-12 flex items-center">
                    <span className="text-purple-400 mr-2">04.</span> Skills
                    <span className="ml-4 h-px bg-white/20 flex-grow max-w-xs"></span>
                </h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {categories.map((cat, idx) => (
                        <div key={idx} className="glass-card p-6 rounded-lg border-t-2 border-t-transparent hover:border-t-purple-500 transition-all">
                            <h3 className="text-xl font-bold text-center mb-6 text-cyan-400">{cat.title}</h3>
                            <div className="flex flex-wrap justify-center gap-3">
                                {cat.skills.map((skill, sIdx) => (
                                    <span
                                        key={sIdx}
                                        className="px-3 py-1 bg-white/5 rounded-full text-sm text-gray-300 border border-white/5 hover:border-purple-500/50 hover:bg-purple-500/10 transition-colors cursor-default"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Skills;
