// CTA.jsx
import React from 'react';
import { Send, TrendingUp } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-20 md:py-32 bg-black text-white font-inter">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-4xl mx-auto">
          
          <TrendingUp className="w-12 h-12 mx-auto text-biscuity-light mb-4" />

          {/* Bold Heading */}
          <h2 className="text-5xl md:text-7xl font-clash-display font-extra-bold uppercase leading-tight mb-6">
            Join the <span className="text-biscuity-light">Movement</span>, Not Just the Trend
          </h2>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Get exclusive early access to drops, style guides, and special offers tailored for the cutting-edge fashion consumer.
          </p>

          {/* Newsletter Form */}
          <div className="max-w-md mx-auto relative">
            <input 
              type="email" 
              placeholder="Enter your edgy email address" 
              className="w-full py-4 pl-6 pr-16 text-black bg-white rounded-full font-inter focus:outline-none focus:ring-2 focus:ring-biscuity-light"
            />
            <button 
              aria-label="Subscribe"
              className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-biscuity-light text-black p-3 rounded-full hover:bg-white transition duration-200"
            >
              <Send className="w-6 h-6" />
            </button>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default CTA;