import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = ({ children }) => {
    return (
        <div className="flex flex-col min-h-screen bg-primary transition-colors duration-300">
            <Navbar />
            <main className="flex-grow pt-20 px-6 container mx-auto">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
