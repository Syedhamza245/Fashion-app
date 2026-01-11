// QuoteScroll.jsx (Cinematic, Animated Gradient Motto)
import React from 'react';
import { Sparkles } from 'lucide-react';

const QuoteScroll = () => {
    return (
        // The background uses a subtle, moving gradient overlay (requires CSS)
        <section className="py-28 md:py-48 bg-black text-white relative overflow-hidden">
            
            {/* Animated Gradient Overlay (Requires CSS Keyframes) */}
            {/* SUGGESTED CSS: 
              @keyframes gradient-shift {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
              }
              .animate-gradient {
                background: linear-gradient(90deg, #1f1f1f, #333333, #1f1f1f);
                background-size: 200% 200%;
                animation: gradient-shift 15s ease infinite;
              } 
            */}
            <div className="absolute inset-0 bg-gradient-shift"></div> 

            <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 text-center">
                
                <Sparkles className="w-12 h-12 mx-auto text-biscuity-light mb-8" />

                {/* Main Quote - Huge, simple, elegant, and tracked */}
                <h2 className="text-6xl md:text-9xl font-clash-display font-extra-bold uppercase leading-none tracking-tighter max-w-6xl mx-auto">
                    <span className="text-biscuity-light block">Beyond</span>
                    <span className="text-white block">Ephemeral Trends.</span>
                </h2>

                {/* Separator */}
                <div className="h-0.5 border-b border-gray-600 w-full max-w-4xl mx-auto my-16"></div>
                
                {/* Detailed Statement - High Readability */}
                <p className="text-xl md:text-2xl font-inter max-w-4xl mx-auto text-gray-400 italic">
                    "We are not here to participate in the cycle of disposable fashion. We are here to **create lasting iconography**—pieces that mature and tell a story over a lifetime."
                </p>
                
                <p className="text-md font-clash-grotesk uppercase tracking-widest text-biscuity-light mt-6">
                    — The Style Director
                </p>
            </div>
        </section>
    );
};

export default QuoteScroll;