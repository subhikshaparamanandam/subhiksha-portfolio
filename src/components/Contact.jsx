import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-20 mb-20 text-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="max-w-2xl mx-auto"
            >
                <p className="text-cyan-400 font-mono mb-4">06. What's Next?</p>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Get In Touch</h2>
                <p className="text-gray-400 text-lg mb-10">
                    Whether you have a question, a project idea, or just want to say hi,
                    I'll try my best to get back to you!
                </p>

                <div className="flex justify-center gap-6">
                    <a
                        href="mailto:psubhikshap@gmail.com"
                        className="flex items-center gap-2 px-8 py-4 border border-purple-500 text-purple-400 rounded hover:bg-purple-500/10 transition-colors"
                    >
                        <Mail size={20} />
                        Say Hello
                    </a>
                    <a
                        href="https://www.linkedin.com/in/psubhiksha/" // Assumed URL structure
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-8 py-4 border border-cyan-500 text-cyan-400 rounded hover:bg-cyan-500/10 transition-colors"
                    >
                        <Linkedin size={20} />
                        Connect
                    </a>
                </div>
            </motion.div>
        </section>
    );
};

export default Contact;
