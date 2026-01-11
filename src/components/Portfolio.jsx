// Portfolio.jsx (Ultimate Premium, Subtle Animation Vibe)
import React from 'react';
import { Award, Zap } from 'lucide-react';
import c1old from '../assets/c1old.jpg';

const Portfolio = () => {
    // High-quality public domain images for better rendering
    const pressImageEditorial = 'https://images.pexels.com/photos/10393049/pexels-photo-10393049.jpeg?auto=compress&cs=tinysrgb&w=800';
    const awardShotClean = c1old;

    // Minimalist Brand Mentions (Using Grid and Borders for Structure)
    const brandMentions = [
        { name: 'VOGUE' }, { name: 'NYFW' }, { name: 'GQ' }, { name: 'H. BAZAAR' }, { name: 'ELLE' },
    ];

    return (
        <section className="py-24 md:py-36 bg-biscuity-light text-black font-inter overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                
                {/* Section Header */}
                <h2 className="text-5xl md:text-7xl font-clash-display font-extra-bold uppercase mb-16 text-center">
                    The <br/>Global Narrative
                </h2>

                {/* Main Editorial Grid (Image and Text Split) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-start">
                    
                    {/* Left: Press Overview Text (Subtle Fade-in/Scroll Animation Recommended) */}
                    <div className="p-4 border-l-4 border-black self-stretch flex flex-col justify-between">
                        <div>
                            <p className="text-sm uppercase tracking-[0.2em] text-gray-600 mb-4">Press & Features</p>
                            <h3 className="text-4xl font-clash-display font-extra-bold leading-snug mb-6">
                                Defining the Next Chapter of Luxury Streetwear.
                            </h3>
                            <p className="text-lg text-gray-700">
                                Our work is frequently covered in international publications, recognizing our commitment to **architectural design** and ethical sourcing. We are the voice of a new generation of creators.
                            </p>
                        </div>
                        <a href="#" className="mt-8 flex items-center text-sm font-semibold uppercase hover:text-gray-700 transition duration-300">
                            View All Publications →
                        </a>
                    </div>

                    {/* Right: Primary Editorial Image (Enhanced Hover Effect) */}
                    <div className="relative h-[550px] rounded-lg overflow-hidden shadow-2xl group cursor-pointer">
                         <img 
                            src={pressImageEditorial} 
                            alt="Fashion model editorial shot" 
                            className="w-full h-full object-cover object-center transition duration-500 group-hover:scale-[1.05]"
                        />
                         {/* Subtle Overlay Hint */}
                         <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition duration-500 flex items-end p-6">
                             <p className="text-white text-md font-clash-grotesk uppercase tracking-wider border-b border-white">Featured Editorial, 2025</p>
                         </div>
                    </div>
                </div>

                {/* Brand Mentions - Horizontal Scrolling/Marquee Effect Suggested */}
                <div className="grid grid-cols-2 sm:grid-cols-5 border-t border-b border-black">
                    {brandMentions.map((brand) => (
                        <div key={brand.name} className="py-5 text-center border-r border-black last:border-r-0 text-xl font-clash-grotesk font-medium uppercase tracking-wider text-black opacity-80 hover:opacity-100 transition duration-300">
                            {brand.name}
                        </div>
                    ))}
                </div>

                {/* Awards Section - Clean, High Contrast List */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-20 items-start">
                    
                    {/* Left: Awards List */}
                    <div className="space-y-6">
                        {/* Award Item 1 */}
                        <div className="flex items-start space-x-4 p-5 bg-white shadow-lg rounded-lg border-l-8 border-black">
                            <Award className="w-8 h-8 text-black flex-shrink-0 mt-1" />
                            <div>
                                <h4 className="text-xl font-clash-grotesk font-bold">International Designer of the Year</h4>
                                <p className="text-sm text-gray-600">Presented by the Global Fashion Institute, Paris, 2024</p>
                            </div>
                        </div>

                        {/* Award Item 2 */}
                        <div className="flex items-start space-x-4 p-5 bg-white shadow-lg rounded-lg border-l-8 border-black">
                            <Zap className="w-8 h-8 text-black flex-shrink-0 mt-1" />
                            <div>
                                <h4 className="text-xl font-clash-grotesk font-bold">Pioneering Vision Award</h4>
                            </div>
                            <p className="text-sm text-gray-600 ml-[44px]">Recognized for technical innovation and material science.</p>
                        </div>
                    </div>

                    {/* Right: Awards Image */}
                    <div className="h-[400px] rounded-lg overflow-hidden shadow-2xl">
                        <img 
                            src={awardShotClean} 
                            alt="Award ceremony or backstage fashion moment" 
                            className="w-full h-full object-cover object-center"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Portfolio;