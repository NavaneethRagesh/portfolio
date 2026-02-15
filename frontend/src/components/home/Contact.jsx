import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaGithub } from 'react-icons/fa';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form Submit:', formData);
        alert('Thank you for your message! I will get back to you soon.');
    };

    return (
        <section id="contact" className="py-20 bg-secondary/30">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-main mb-4">Get In Touch</h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-gray-500 to-white mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className="text-2xl font-bold text-main mb-6">Let's connect</h3>
                        <p className="text-muted mb-8 text-lg">
                            I'm currently looking for new opportunities and my inbox is always open.
                            Whether you have a question or just want to say hi, I'll try my best to get back to you!
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="p-4 rounded-full bg-primary/80 text-main border border-white/5">
                                    <FaEnvelope />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-muted uppercase tracking-widest">Email</h4>
                                    <p className="text-main">navanéeth.ragesh@example.com</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="p-4 rounded-full bg-primary/80 text-main border border-white/5">
                                    <FaMapMarkerAlt />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-muted uppercase tracking-widest">Location</h4>
                                    <p className="text-main">Bangalore, India</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-6 mt-10">
                            <a href="#" className="text-muted hover:text-main text-2xl transition-colors"><FaLinkedin /></a>
                            <a href="#" className="text-muted hover:text-main text-2xl transition-colors"><FaGithub /></a>
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-primary border border-white/5">
                            <div className="mb-6">
                                <label className="block text-sm font-bold text-muted uppercase tracking-widest mb-2">Name</label>
                                <input
                                    type="text"
                                    className="w-full bg-secondary border border-white/10 rounded-lg p-3 text-main focus:border-white/30 outline-none transition-all"
                                    placeholder="Your Name"
                                    required
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div className="mb-6">
                                <label className="block text-sm font-bold text-muted uppercase tracking-widest mb-2">Email</label>
                                <input
                                    type="email"
                                    className="w-full bg-secondary border border-white/10 rounded-lg p-3 text-main focus:border-white/30 outline-none transition-all"
                                    placeholder="your@email.com"
                                    required
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                            <div className="mb-6">
                                <label className="block text-sm font-bold text-muted uppercase tracking-widest mb-2">Message</label>
                                <textarea
                                    className="w-full bg-secondary border border-white/10 rounded-lg p-3 text-main h-32 focus:border-white/30 outline-none transition-all"
                                    placeholder="Hello..."
                                    required
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                ></textarea>
                            </div>
                            <button className="w-full py-4 bg-main text-primary rounded-lg font-bold hover:opacity-90 transition-opacity">
                                Send Message
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
