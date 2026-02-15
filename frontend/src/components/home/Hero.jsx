import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import HeroBackground from '../ui/HeroBackground';

const Hero = () => {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden -mt-20">
            {/* 3D Animated Background */}
            <HeroBackground />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-xl md:text-2xl text-accent font-inter mb-4">
                        Hello, I'm <span className="text-main font-bold">Navaneeth Ragesh</span>
                    </h2>
                </motion.div>

                <motion.h1
                    className="text-5xl md:text-7xl font-bold font-space text-main mb-6 tracking-tight"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    building <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-400 to-gray-100 dark:from-gray-200 dark:to-gray-500">unique</span> <br />
                    digital experiences.
                </motion.h1>

                <motion.p
                    className="text-muted text-lg md:text-xl max-w-2xl mx-auto mb-10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    A passionate MCA student and aspiring Full-Stack Developer base in Bangalore.
                    I craft modern, user-centric web applications with a focus on creativity and performance.
                </motion.p>

                <motion.div
                    className="flex flex-col md:flex-row items-center justify-center gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <Link
                        to="/projects"
                        className="px-8 py-3 bg-main text-primary rounded-lg font-medium hover:opacity-90 transition-opacity"
                    >
                        View My Work
                    </Link>
                    <Link
                        to="/contact"
                        className="px-8 py-3 border border-main/20 text-main rounded-lg font-medium hover:bg-main/5 transition-colors backdrop-blur-sm"
                    >
                        Contact Me
                    </Link>
                    <a
                        href="/resume.pdf"
                        download
                        className="px-8 py-3 border border-main/20 text-main rounded-lg font-medium hover:bg-main/5 transition-colors backdrop-blur-sm"
                    >
                        Download Resume
                    </a>
                </motion.div>
            </div>

            {/* Scroll Down Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
            >
                <div className="w-6 h-10 border-2 border-main/30 rounded-full flex justify-center p-1">
                    <div className="w-1 h-2 bg-main rounded-full"></div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
