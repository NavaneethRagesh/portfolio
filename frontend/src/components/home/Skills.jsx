import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJs, FaGitAlt } from 'react-icons/fa';
import { SiPostgresql } from 'react-icons/si';

const proficient = [
    { name: 'HTML5', icon: <FaHtml5 className="text-orange-500" /> },
    { name: 'CSS3', icon: <FaCss3Alt className="text-blue-500" /> },
    { name: 'JavaScript', icon: <FaJs className="text-yellow-400" /> },
    { name: 'React', icon: <FaReact className="text-blue-400" /> },
    { name: 'Node.js', icon: <FaNodeJs className="text-green-500" /> },
    { name: 'PostgreSQL', icon: <SiPostgresql className="text-blue-300" /> },
    { name: 'Git', icon: <FaGitAlt className="text-red-500" /> },
];

const learning = [
    { name: 'Full Stack Dev', icon: <span className="text-2xl">🚀</span> },
    { name: 'API Integration', icon: <span className="text-2xl">🔗</span> },
    { name: 'Python', icon: <span className="text-2xl">🐍</span> },
];

const SkillCategory = ({ title, skills, delayOffset }) => (
    <div className="mb-12">
        <h3 className="text-2xl font-bold text-main mb-6 text-center">{title}</h3>
        <div className="flex flex-wrap justify-center gap-6">
            {skills.map((skill, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: delayOffset + (index * 0.1) }}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="bg-secondary/40 px-6 py-4 rounded-xl border border-white/5 flex flex-col items-center justify-center gap-3 hover:bg-secondary/60 hover:border-white/20 transition-all cursor-pointer min-w-[120px]"
                >
                    <div className="text-4xl opacity-90">
                        {skill.icon}
                    </div>
                    <span className="text-muted font-medium text-sm">{skill.name}</span>
                </motion.div>
            ))}
        </div>
    </div>
);

const Skills = () => {
    return (
        <section id="skills" className="py-20 bg-primary">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-main mb-4">Skillset</h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-gray-500 to-white mx-auto rounded-full"></div>
                    <p className="text-muted mt-4">Constantly learning and expanding my tech stack.</p>
                </motion.div>

                <div className="max-w-5xl mx-auto">
                    <SkillCategory title="I work with" skills={proficient} delayOffset={0} />
                    <SkillCategory title="I am learning" skills={learning} delayOffset={0.4} />
                </div>
            </div>
        </section>
    );
};

export default Skills;
