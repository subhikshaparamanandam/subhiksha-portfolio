import React from 'react';
import { motion } from 'framer-motion';
import { Folder, Github, ExternalLink, Lock, FileText, Users } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            title: 'Cloud Crypt',
            description: 'A secure cloud storage system using React & Python. Implemented noise-based image encryption to ensure high-level data protection and confidentiality.',
            tech: ['React', 'Python', 'Encryption'],
            icon: <Lock size={40} className="text-cyan-400 mb-4" />
        },
        {
            title: 'AI Resume Critiquer',
            description: 'An NLP-driven system utilizing spaCy and NLTK to analyze resumes. Provides actionable structural feedback to help job seekers improve their CVS.',
            tech: ['Python', 'NLP', 'spaCy', 'NLTK'],
            icon: <FileText size={40} className="text-purple-400 mb-4" />
        },
        {
            title: 'Employee Management',
            description: 'A robust Python & SQL system with Role-Based Access Control (RBAC). Streamlines employee data management with secure authentication levels.',
            tech: ['Python', 'SQL', 'RBAC'],
            icon: <Users size={40} className="text-green-400 mb-4" />
        }
    ];

    return (
        <section id="projects" className="py-20">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="text-3xl font-bold mb-12 flex items-center">
                    <span className="text-purple-400 mr-2">03.</span> Projects
                    <span className="ml-4 h-px bg-white/20 flex-grow max-w-xs"></span>
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -10 }}
                            className="glass-card p-8 rounded-xl relative group overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-4">
                                <Github size={20} className="cursor-pointer hover:text-cyan-400" />
                                <ExternalLink size={20} className="cursor-pointer hover:text-purple-400" />
                            </div>

                            {project.icon}

                            <h3 className="text-xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">{project.title}</h3>

                            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mt-auto">
                                {project.tech.map((t) => (
                                    <span key={t} className="text-xs font-mono text-purple-300">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Projects;
