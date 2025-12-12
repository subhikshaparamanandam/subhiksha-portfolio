import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Background from './components/Background';

function App() {
    return (
        <div className="relative min-h-screen">
            <Background />
            <Navbar />
            <main className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <Hero />
                <About />
                <Experience />
                <Projects />
                <Skills />
                <Certifications />
                <Contact />
            </main>

            <footer className="py-6 text-center text-gray-500 text-sm relative z-10">
                <p>Designed by Subhiksha P © 2025</p>
            </footer>
        </div>
    );
}

export default App;
