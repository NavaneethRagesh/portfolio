import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
    {
        title: 'E-commerce Platform',
        description: 'A full-featured online store with cart functionality and payment integration.',
        image: 'https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        tech_stack: ['React', 'Node.js', 'PostgreSQL'],
        live_link: '#',
        github_link: '#'
    },
    {
        title: 'Task Management App',
        description: 'Collaborative tool for managing projects and team tasks efficiently.',
        image: 'https://images.unsplash.com/photo-1540350394557-8d14678e7f91?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        tech_stack: ['Next.js', 'Tailwind', 'MongoDB'],
        live_link: '#',
        github_link: '#'
    },
    {
        title: 'AI Portfolio',
        description: 'A modern developer portfolio powered by advanced 3D effects.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        tech_stack: ['React', 'Three.js', 'Framer Motion'],
        live_link: '#',
        github_link: '#'
    }
];

const Projects = () => {
    const [filter, setFilter] = useState('All');
    const categories = ['All', 'React', 'Node.js', 'Next.js'];

    const filteredProjects = filter === 'All'
        ? projects
        : projects.filter(p => p.tech_stack.some(tech => tech.includes(filter)));

    return (
        <section id="projects" className="py-20 bg-secondary/20">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-main mb-4">Latest Projects</h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-gray-500 to-white mx-auto rounded-full mb-8"></div>

                    {/* Filter Buttons */}
                    <div className="flex flex-wrap justify-center gap-4 mb-12">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-6 py-2 rounded-full border transition-all ${filter === cat
                                        ? 'bg-main text-primary border-main'
                                        : 'border-white/10 text-muted hover:border-white/30'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {filteredProjects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-primary/50 rounded-2xl overflow-hidden border border-white/5 hover:border-white/20 transition-all group"
                        >
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6">
                                    <a href={project.github_link} className="text-white text-2xl hover:text-gray-300 transition-colors"><FaGithub /></a>
                                    <a href={project.live_link} className="text-white text-2xl hover:text-gray-300 transition-colors"><FaExternalLinkAlt /></a>
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tech_stack.map((tech) => (
                                        <span key={tech} className="text-[10px] uppercase font-bold tracking-widest text-muted border border-white/10 px-2 py-1 rounded">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <h3 className="text-xl font-bold text-main mb-2">{project.title}</h3>
                                <p className="text-muted text-sm line-clamp-2">
                                    {project.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
