'use client';

import React, { useState } from "react";
import { Menu, X } from 'lucide-react';

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="fixed top-0 w-full bg-[#FFFFFF20] z-50 bg-gradient-to-b from-black/60 to-transparent border-b-[1px] border-gray-700">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
                <div className="text-2xl md:text-3xl font-extrabold text-white drop-shadow-lg">
                    Avina Academy
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex flex-1 justify-center items-center space-x-10 text-lg font-medium">
                    {['Home', 'Classes', 'Instructors', 'Contact'].map((item) => (
                        <a href="#" key={item} className="text-white hover:text-pink-200 transition">
                            {item}
                        </a>
                    ))}
                </nav>

                <div className="hidden md:block">
                    <a
                        href="tel:+989120718121"
                        className="inline-block px-5 py-2 border border-pink-300 text-white font-semibold rounded-lg shadow hover:border-pink-500 transition"
                    >
                        Register for ballet classes
                    </a>
                </div>

                <div className="md:hidden">
                    <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
                        {menuOpen ? (
                            <X className="text-white w-6 h-6" />
                        ) : (
                            <Menu className="text-white w-6 h-6" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation SlideDown */}
            <div
                className={`md:hidden bg-black/80 transition-all duration-500 overflow-hidden ${
                    menuOpen ? 'max-h-[500px] opacity-100 px-6 py-6' : 'max-h-0 opacity-0 px-6'
                }`}
            >
                <div className="flex flex-col items-center space-y-4">
                    {['Home', 'Classes', 'Instructors', 'Contact'].map((item) => (
                        <a
                            href="#"
                            key={item}
                            className="text-white text-base font-medium hover:text-pink-200 transition"
                        >
                            {item}
                        </a>
                    ))}
                    <a
                        href="tel:+989120718121"
                        className="inline-block px-5 py-2 border border-pink-300 text-white font-semibold rounded-lg shadow hover:border-pink-500 transition"
                    >
                        Register for ballet classes
                    </a>
                </div>
            </div>
        </header>
    );
}

export default Header;
        



