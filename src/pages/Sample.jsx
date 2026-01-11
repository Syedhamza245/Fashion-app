// Hero.jsx
import React from 'react';
import { ArrowRight } from 'lucide-react';
import Header from '../components/Header';
import model from '../assets/Adobe Express - file (1).png'

const Sample = () => {
  // इमेज के लिए एक प्लेसहोल्डर URL
  const modelImageUrl = model;
  
  return (
    <>
    <Header/>
    <section className="min-h-screen bg-biscuity-light font-inter flex items-center justify-center p-4 pt-20 md:p-8">
      <div className="max-w-7xl w-full mx-auto relative overflow-hidden rounded-xl shadow-2xl bg-white text-black">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 h-full">
          
          {/* Left Text/CTA Section */}
          <div className="lg:col-span-3 p-6 sm:p-12 flex flex-col justify-center">
            
            {/* Heading */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-tight mb-6 
                       font-clash-grotesk font-extra-bold uppercase"> 
                       {/* Clash Display या Clash Grotesk में से एक इस्तेमाल किया गया है */}
              Fashion for All, <br className="hidden sm:block" />
              Every Day
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg max-w-lg mb-8 text-gray-700">
              Discover your personal style and make a statement with every outfit. Shop with us to elevate your wardrobe and bring your fashion game to the next level.
            </p>

            {/* CTA Button */}
            <button className="flex items-center justify-center w-full sm:w-64 px-6 py-3 text-lg bg-black text-white rounded-full font-medium tracking-wide hover:bg-gray-800 transition duration-300">
              Shop Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </div>

          {/* Right Image Section */}
          <div className="lg:col-span-2 relative h-96 lg:h-auto bg-gray-100 flex items-center justify-center">
            {/* The actual image from the user's provided file would go here */}
            {/* Note: I'm using a placeholder as I cannot render the actual image file here */}
            <img 
              src={modelImageUrl} 
              alt="Gen Z models showcasing fashion outfits" 
              className="w-full h-full object-cover rounded-tr-xl rounded-br-xl lg:rounded-tl-none lg:rounded-bl-none rounded-t-xl" 
            />
            
            {/* The circular graphic overlay similar to the image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 border-2 border-orange-400 border-opacity-70 rounded-full animate-pulse-slow"></div>
          </div>
        </div>

        {/* Lower Banner/Sale Section (नीचे के भाग का एक हिस्सा) */}
        <div className="p-6 sm:p-12 border-t border-gray-100 bg-white">
          <p className="text-xl sm:text-2xl font-clash-grotesk font-medium text-center">
            Browse through our carefully curated collection of high-quality clothing and accessories — featuring the latest trends and styles <span className="text-3xl font-extra-bold">*</span>
          </p>
        </div>
        
        {/* Winter Sale Heading - एक उदाहरण */}
        <div className="p-6 sm:px-12 pt-0 bg-white">
            <h2 className="text-3xl sm:text-4xl font-clash-grotesk font-extra-bold">
                Winter Sale 2023
            </h2>
        </div>
      </div>
    </section>
    </>
  );
};

export default Sample;