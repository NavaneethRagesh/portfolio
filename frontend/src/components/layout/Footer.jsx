import React from 'react';

const Footer = () => {
    return (
        <footer className="py-12 bg-primary border-t border-white/5">
            <div className="container mx-auto px-6 text-center">
                <p className="text-muted text-sm tracking-widest uppercase font-bold mb-4">
                    Navaneeth Ragesh &copy; {new Date().getFullYear()}
                </p>
                <div className="flex justify-center gap-8">
                    <a href="#" className="text-muted hover:text-white transition-colors">GitHub</a>
                    <a href="#" className="text-muted hover:text-white transition-colors">LinkedIn</a>
                    <a href="#" className="text-muted hover:text-white transition-colors">Twitter</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
