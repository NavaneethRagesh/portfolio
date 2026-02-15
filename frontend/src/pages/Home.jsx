import React from 'react';
import Hero from '../components/home/Hero';
import About from '../components/home/About';
import Skills from '../components/home/Skills';
import Projects from '../components/home/Projects';
import BlogPreview from '../components/home/BlogPreview';
import Contact from '../components/home/Contact';

const Home = () => {
    return (
        <div>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <BlogPreview />
            <Contact />
        </div>
    );
};

export default Home;
