// FeaturedProducts.jsx (Now focused on Visual Showcase)
import React from 'react';
import { Maximize, ArrowRight } from 'lucide-react'; // Maximize icon for viewing detail

// Demo Collection Data
const collections = [
    { id: 1, name: 'The Deconstructed Line', season: 'AW25', image: 'https://via.placeholder.com/400x500?text=Collection+Shot+1', tagColor: 'text-black' },
    { id: 2, name: 'Urban Utility', season: 'SS25', image: 'https://via.placeholder.com/400x500?text=Collection+Shot+2', tagColor: 'text-black' },
    { id: 3, name: 'Glitch & Gradient', season: 'FW24', image: 'https://via.placeholder.com/400x500?text=Collection+Shot+3', tagColor: 'text-white' },
    { id: 4, name: 'Raw Denim Aesthetics', season: 'SS24', image: 'https://via.placeholder.com/400x500?text=Collection+Shot+4', tagColor: 'text-black' },
];

const FeaturedProducts = () => {
  return (
    <section className="py-16 md:py-24 bg-biscuity-light text-black font-inter">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Heading */}
        <h2 className="text-4xl md:text-5xl font-clash-display font-extra-bold uppercase mb-12 text-center">
          Explore Our <span className="text-white bg-black px-3 py-1 rounded-full">Vision</span>
        </h2>

        {/* Collections Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {collections.map((collection) => (
            <div 
              key={collection.id} 
              className="group bg-white rounded-lg overflow-hidden relative cursor-pointer shadow-lg transition duration-500 hover:shadow-2xl hover:scale-[1.02]"
            >
              {/* Collection Image Area */}
              <div className="relative h-72 md:h-96 overflow-hidden">
                <img 
                  src={collection.image} 
                  alt={collection.name} 
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                />
                
                {/* Visual Overlay for Details */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center">
                    <button 
                        aria-label={`View ${collection.name}`}
                        className="flex items-center text-white text-md font-semibold bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white hover:bg-white hover:text-black transition duration-300"
                    >
                        View Collection <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                </div>

                {/* Always Visible Tag/Season */}
                <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-xs font-bold px-3 py-1 rounded-full text-black">
                    {collection.season}
                </span>
              </div>

              {/* Collection Info (Always Visible) */}
              <div className="p-3 text-center md:text-left">
                <h3 className="text-lg font-clash-grotesk font-semibold uppercase truncate">
                  {collection.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
        
        {/* CTA to Main Gallery/Archive */}
        <div className="text-center mt-12">
             <button className="px-8 py-3 text-lg font-inter font-medium bg-black text-white rounded-full hover:bg-gray-800 transition duration-300 shadow-md">
                View All Collections & Archives
            </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;