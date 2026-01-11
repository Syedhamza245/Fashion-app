// Footer.jsx
import React from 'react';
import { Instagram, Twitter, Mail } from 'lucide-react';

const Footer = () => {
    const footerLinks = [
        { title: 'Shop', items: ['New Drops', 'Archive Sale', 'Lookbook', 'Custom Fit'] },
        { title: 'Brand', items: ['Our Ethos', 'Press & Awards', 'Careers', 'Contact'] },
        { title: 'Support', items: ['FAQ', 'Shipping', 'Returns', 'Size Guide'] },
    ];

    return (
        // Footer background changed to white/biscuity-light
        <footer className="bg-biscuity-light text-black pt-16 pb-8 font-inter">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-10 border-b border-gray-300 pb-12">
                    
                    {/* Logo/Branding */}
                    <div className="col-span-2 md:col-span-2">
                         <a href="/" className="text-4xl font-clash-grotesk font-extra-bold tracking-tighter uppercase text-black mb-4 block">
                            Style*
                        </a>
                        <p className="text-sm text-gray-700 max-w-xs mb-6">
                            Redefining boundaries of street couture since 2024. Based in Global Fashion Hub.
                        </p>
                        
                        {/* Social Links */}
                        <div className="flex space-x-4">
                            <a href="#" aria-label="Instagram" className="text-black hover:text-gray-700 transition"><Instagram className="w-5 h-5" /></a>
                            <a href="#" aria-label="Twitter" className="text-black hover:text-gray-700 transition"><Twitter className="w-5 h-5" /></a>
                            <a href="#" aria-label="Email" className="text-black hover:text-gray-700 transition"><Mail className="w-5 h-5" /></a>
                        </div>
                    </div>

                    {/* Navigation Links */}
                    {footerLinks.map((section) => (
                        <div key={section.title} className="col-span-1">
                            <h3 className="text-lg font-clash-grotesk font-bold uppercase mb-4 text-black">
                                {section.title}
                            </h3>
                            <ul className="space-y-2 text-sm">
                                {section.items.map((item) => (
                                    <li key={item}>
                                        {/* Link color changed to gray-700, hover to black */}
                                        <a href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-gray-700 hover:text-black transition">
                                            {item}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Copyright & Legal */}
                <div className="mt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
                    <p>&copy; {new Date().getFullYear()} Style*. All rights reserved.</p>
                    <div className="flex space-x-4 mt-2 md:mt-0">
                        <a href="#" className="hover:text-black">Privacy Policy</a>
                        <span className="text-gray-500">|</span>
                        <a href="#" className="hover:text-black">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;