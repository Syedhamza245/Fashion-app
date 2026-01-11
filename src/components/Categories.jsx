// Categories.jsx (Now Lookbook Showcase - Fully Responsive)
import React from 'react';
import { ArrowRight } from 'lucide-react';

// Make sure your import paths are correct
import c1 from '../assets/c1.jpg';
import c2 from '../assets/c2.jpg';
import c3 from '../assets/c3.jpg';
import c4 from '../assets/c4.jpg';
import c5 from '../assets/c5.jpg';

const Categories = () => {
    // इमेजेज़: यह ग्रिड फॉर्मेट आपकी इमेजेज़ को प्रभावशाली तरीके से दिखाएगा
    const showcaseImages = [
        { id: 1, url: c4, span: 'col-span-1 row-span-2' }, // Tall Image
        { id: 2, url: c2, span: 'col-span-2 row-span-1' }, // Wide Image
        { id: 3, url: c3, span: 'col-span-1 row-span-1' },
        { id: 4, url: c1, span: 'col-span-1 row-span-1' },
        { id: 5, url: c5, span: 'col-span-2 row-span-1' }, // Wide Image
    ];

    return (
        <section className="mb-0 py-16 md:py-24 bg-white text-black font-inter">
            <div className="max-w-7xl mx-auto px-4 md:px-8">

                {/* Section Heading */}
                <h2 className="text-4xl md:text-5xl font-clash-display font-extra-bold uppercase mb-12 text-center">
                    The <span className="bg-biscuity-light px-3 py-1 rounded-full">Summer '25</span> Lookbook
                </h2>

                {/* Dynamic Image Grid - Fully Responsive and Content-Driven */}
                {/* Removed fixed height (h-[...]), using auto-rows-fr for equal row sizing on desktop */}
                <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-none md:grid-rows-2 gap-4 md:gap-6 md:auto-rows-fr"> 
                    
                    {/* Iterate over all images */}
                    {showcaseImages.map((image, index) => (
                        <div
                            key={image.id}
                            className={`relative overflow-hidden rounded-xl shadow-lg 
                                // Desktop Spanning (for md screens and up)
                                ${image.span} 
                                // Hide Tall Image container on mobile for separate display
                                ${index === 0 ? 'hidden md:block' : 'h-[250px] md:h-full'}` // Standard mobile height for standard images
                            }
                        >
                            <img
                                src={image.url}
                                alt={`Lookbook Image ${image.id}`}
                                className="w-full h-full object-cover transition duration-500 hover:scale-105"
                            />
                            {/* Optional: Collection Tag */}
                            <div className="absolute bottom-3 left-3 bg-black/70 text-white text-xs px-3 py-1 rounded-full font-medium">
                                Collection {image.id}
                            </div>
                        </div>
                    ))}

                    {/* Mobile Fallback/Tall Image (Optimized for Mobile Screens) */}
                    <div className="relative overflow-hidden rounded-xl shadow-lg col-span-2 h-[350px] md:hidden"> 
                        <img src={showcaseImages[0].url} alt="Mobile Look" className="w-full h-full object-cover" />
                        <div className="absolute bottom-3 left-3 bg-black/70 text-white text-xs px-3 py-1 rounded-full font-medium">
                            Collection 1
                        </div>
                    </div>
                </div>

                {/* CTA - Margin kept at mt-6, fully centered */}
                <div className="text-center mt-6">
                    <button className="flex items-center justify-center mx-auto px-8 py-3 text-lg font-inter font-medium border-2 border-black text-black rounded-full hover:bg-black hover:text-white transition duration-300">
                        Explore the Full Gallery
                        <ArrowRight className="w-5 h-5 ml-2" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Categories;