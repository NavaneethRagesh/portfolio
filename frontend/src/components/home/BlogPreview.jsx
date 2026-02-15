import React from 'react';
import { motion } from 'framer-motion';

const posts = [
    {
        title: 'Mastering React Performance',
        excerpt: 'Tips and tricks to make your React applications fly.',
        date: 'Oct 12, 2023'
    },
    {
        title: 'Why I Use Node.js for Backend',
        excerpt: 'An exploration of the performance and scalability of Node.js.',
        date: 'Oct 05, 2023'
    },
    {
        title: 'Introduction to Framer Motion',
        excerpt: 'Creating smooth animations in React has never been easier.',
        date: 'Sep 28, 2023'
    }
];

const BlogPreview = () => {
    return (
        <section id="blog" className="py-20 bg-primary">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-main mb-4">Latest Insights</h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-gray-500 to-white mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {posts.map((post, index) => (
                        <motion.article
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="p-8 rounded-2xl bg-secondary/20 border border-white/5 hover:border-white/20 transition-all cursor-pointer"
                        >
                            <span className="text-xs text-muted font-mono">{post.date}</span>
                            <h3 className="text-xl font-bold text-main mt-2 mb-4 group-hover:text-white transition-colors">
                                {post.title}
                            </h3>
                            <p className="text-muted text-sm mb-6">
                                {post.excerpt}
                            </p>
                            <button className="text-main font-bold text-sm tracking-widest uppercase hover:underline">
                                Read More →
                            </button>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BlogPreview;
