import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const Certifications = () => {
    const certs = [
        {
            name: 'Cyber Job Simulation',
            issuer: 'Deloitte Australia (Forage)',
            year: '2024'
        },
        {
            name: 'Data Analytics Job Simulation',
            issuer: 'Deloitte Australia (Forage)',
            year: '2024'
        },
        {
            name: 'Python Skill Certification',
            issuer: 'One Roadmap',
            year: '2023'
        }
    ];

    return (
        <section id="certifications" className="py-20">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="text-3xl font-bold mb-12 flex items-center">
                    <span className="text-purple-400 mr-2">05.</span> Certifications
                    <span className="ml-4 h-px bg-white/20 flex-grow max-w-xs"></span>
                </h2>

                <div className="flex flex-col md:flex-row gap-6">
                    {certs.map((cert, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -5 }}
                            className="flex-1 glass-card p-6 rounded-lg flex items-start gap-4"
                        >
                            <div className="p-3 bg-purple-500/10 rounded-lg">
                                <Award className="text-purple-400" size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg leading-tight mb-2">{cert.name}</h3>
                                <p className="text-gray-400 text-sm">{cert.issuer}</p>
                                <p className="text-gray-500 text-xs mt-1">{cert.year}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Certifications;
