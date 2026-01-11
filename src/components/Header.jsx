// Header.jsx
import React, { useState, useEffect } from 'react';
import { Menu, Search, ShoppingCart, User, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false); // New state to track scroll position
  const navItems = ['New Arrivals', 'Shop All', 'Sale', 'About Us', 'Contact'];

  // Scroll Event Listener
  useEffect(() => {
    const handleScroll = () => {
      // 50px से ज़्यादा स्क्रॉल करने पर state true हो जाएगा
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    // Cleanup function
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []); // Empty dependency array means this runs once on mount

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Dynamic Header Classes
  const headerClasses = `
    sticky top-0 w-full z-50 transition duration-300
    ${
      scrolled 
        ? 'bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-md' // Scrolled State
        : 'bg-transparent border-b-transparent' // Initial Transparent State
    }
  `;

  return (
    <header className={headerClasses}>
      <div className="max-w-7xl mx-auto flex justify-between items-center text-black px-4 md:px-8 py-4 transition-all duration-300">
        
        {/* Left Section: Account Icon and Menu (Mobile) / Menu (Desktop) */}
        <div className="flex items-center space-x-4">
          <button 
            aria-label="Toggle menu" 
            className="md:hidden p-2 rounded-full hover:bg-gray-100 transition"
            onClick={toggleMenu}
          >
            <Menu className="w-6 h-6" />
          </button>
          <button aria-label="Account" className="hidden md:block p-2 rounded-full hover:bg-gray-100 transition">
            <User className="w-5 h-5" />
          </button>
        </div>

        {/* Center Section: Logo/Branding (Clash Display Font) */}
        <a href="/" className="text-3xl sm:text-4xl font-clash-grotesk font-extra-bold tracking-tighter uppercase">
          Style<span className="text-4xl">*</span>
        </a>

        {/* Right Section: Search and Cart Icons */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          {/* Desktop Search Bar (Hidden on Mobile) - Modern Inline Style */}
          <div className="hidden lg:flex relative items-center w-64 mr-6">
            <input 
              type="text" 
              placeholder="Search products..." 
              // Search bar background should be white, even if header is transparent
              className="w-full py-2 pl-4 pr-10 text-sm font-inter bg-white rounded-full border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black"
            />
            <Search className="w-4 h-4 absolute right-3 text-gray-500" />
          </div>

          {/* Search Icon (Mobile) */}
          <button aria-label="Search" className="p-2 rounded-full hover:bg-gray-100 transition lg:hidden">
            <Search className="w-5 h-5" />
          </button>

          {/* Cart Icon */}
          <button aria-label="Cart" className="p-2 rounded-full hover:bg-gray-100 transition relative">
            <ShoppingCart className="w-5 h-5" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-black rounded-full"></span>
          </button>
        </div>
      </div>

      {/* Full-Screen Mobile Menu Overlay (unchanged) */}
      <div 
        className={`fixed inset-0 bg-white transform transition-transform duration-500 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } md:hidden`}
        role="dialog" 
        aria-modal="true"
        hidden={!isMenuOpen}
      >
        <div className="flex justify-between items-center p-6 border-b">
           <a href="/" className="text-3xl font-clash-grotesk font-extra-bold">Style*</a>
           <button 
             aria-label="Close menu" 
             onClick={toggleMenu}
             className="p-2 text-black"
           >
             <X className="w-8 h-8" />
           </button>
        </div>

        <div className="p-6">
            <div className="relative mb-8">
                <input 
                    type="text" 
                    placeholder="Search all products..." 
                    className="w-full py-3 pl-4 pr-12 text-base font-inter bg-gray-100 rounded-lg border focus:outline-none focus:ring-2 focus:ring-black"
                />
                <Search className="w-5 h-5 absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-600" />
            </div>

            <nav className="flex flex-col space-y-4 text-xl font-inter font-medium">
              {navItems.map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(' ', '-')}`} 
                  className="py-2 text-black border-b border-gray-100 hover:text-gray-600 transition"
                  onClick={toggleMenu} 
                >
                  {item}
                </a>
              ))}
              <a 
                href="#account" 
                className="py-2 text-black border-b border-gray-100 hover:text-gray-600 transition"
                onClick={toggleMenu} 
              >
                My Account
              </a>
            </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;