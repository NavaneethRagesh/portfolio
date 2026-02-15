import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    const experiences = [
        {
            year: 'Present',
            role: 'Master of Computer Applications (MCA)',
            company: 'Kristu Jayanti University, Bengaluru',
            description: 'Currently pursuing MCA, focusing on advanced software engineering, cloud computing, and full-stack development.'
        },
        {
            year: 'Previous',
            role: 'Bachelor of Computer Applications (BCA)',
            company: 'SES College, Sreekandapuram',
            description: 'Built a strong foundation in computer science fundamentals, programming logic, and database management.'
        },
        {
            year: 'LOCATION',
            role: 'Based in Bangalore, India',
            company: 'Originally from Kannur, Kerala',
            description: 'Open to opportunities in Web Development, Frontend, and Junior Full-Stack roles.'
        }
    ];

    return (
        <section id="about" className="py-20 bg-secondary/30">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-main mb-4">About Me</h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-gray-500 to-white mx-auto rounded-full"></div>
                    <p className="text-muted mt-4 max-w-2xl mx-auto">
                        My journey in the tech world has been driven by a passion for solving complex problems and creating intuitive user experiences.
                    </p>
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    <h3 className="text-2xl font-bold text-main mb-8 text-center">Education & Journey</h3>
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="flex gap-4 mb-8 relative md:pl-8 group"
                        >
                            {/* Timeline Line */}
                            <div className="absolute left-0 sm:left-[8.5rem] top-0 h-full w-0.5 bg-gray-700 hidden sm:block group-last:h-20"></div>

                            {/* Dot */}
                            <div className="absolute left-[-5px] sm:left-[8.35rem] top-2 w-3 h-3 bg-white/50 rounded-full hidden sm:block"></div>

                            <div className="flex flex-col sm:flex-row w-full gap-4 sm:gap-10">
                                <div className="min-w-[140px] text-muted font-mono text-sm sm:text-right pt-1">
                                    {exp.year}
                                </div>
                                <div className="bg-primary/50 p-6 rounded-lg border border-white/5 hover:border-white/20 transition-colors w-full">
                                    <h3 className="text-xl font-bold text-main">{exp.role}</h3>
                                    <h4 className="text-muted mb-2">{exp.company}</h4>
                                    <p className="text-muted text-sm leading-relaxed">
                                        {exp.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
