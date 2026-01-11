import { useState, useEffect } from "react";
import { Truck, RefreshCcw, ShieldCheck } from "lucide-react";
import card1 from "../assets/download.webp";
import card2 from "../assets/card2.webp";
import card3 from "../assets/card3.webp";
import slider1 from "../assets/slider1.webp";
import slider2 from "../assets/slider2.webp";
import slider3 from "../assets/slider3.webp";
import Header from "../components/Header";

const slides = [
    {
        title: "Happiness in\nshopping.",
        subtitle: "BEST DEAL FOREVER",
        desc: "There are many variations of passages of Lorem Ipsum available, but the majority.",
        image: slider1,
    },
    {
        title: "Fashion that\nfits you.",
        subtitle: "NEW COLLECTION",
        desc: "Discover the latest trends curated just for your lifestyle.",
        image: slider2,
    },
    {
        title: "Style meets\ncomfort.",
        subtitle: "SUMMER SALE",
        desc: "Upgrade your wardrobe with premium quality outfits.",
        image: slider3,
    },
];

export default function Hero() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % slides.length);
        }, 4500);
        return () => clearInterval(timer);
    }, []);

    return (
        <>
        <Header/>
        <section className="w-full px-4 sm:px-6 md:px-8 mt-3">
            {/* HERO SLIDER */}
            <div className="relative max-w-8xl mx-auto bg-[#b7e4e4] rounded-[28px] overflow-hidden flex flex-col md:flex-row items-center md:items-stretch px-4 sm:px-6 md:px-16 py-10 md:py-16">

                {/* Decorative Dots Top-Left */}
                <div className="absolute top-6 left-6 grid grid-cols-6 gap-1.5 opacity-30 hidden sm:grid">
                    {Array.from({ length: 24 }).map((_, i) => (
                        <span key={i} className="w-1.5 h-1.5 bg-white rounded-full"></span>
                    ))}
                </div>

                {/* Content + Image */}
                <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 w-full gap-8 items-center">

                    {/* LEFT TEXT */}
                    <div className="flex flex-col justify-center gap-4 md:gap-6 text-center md:text-left">
                        <span className="text-xs sm:text-sm font-semibold tracking-widest text-gray-700">
                            {slides[index].subtitle}
                        </span>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl leading-snug md:leading-tight font-extrabold text-[#1f3b5b] whitespace-pre-line">
                            {slides[index].title}
                        </h1>

                        <p className="text-sm sm:text-base md:text-base text-gray-700 max-w-md mx-auto md:mx-0">
                            {slides[index].desc}
                        </p>

                        {/* Center button on mobile */}
                        <div className="flex justify-center md:justify-start">
                            <button className="w-fit px-6 sm:px-8 py-2 sm:py-3 bg-white text-sm sm:text-base font-semibold rounded-full shadow-md hover:shadow-lg transition">
                                GET IT NOW
                            </button>
                        </div>
                    </div>

                    {/* RIGHT IMAGE */}
                    <div className="relative flex justify-center md:justify-end items-center md:items-end">
                        <div className="absolute w-[180px] sm:w-[280px] md:w-[360px] h-[180px] sm:h-[280px] md:h-[360px] rounded-full bg-white/30 mt-100"></div>
                        <img
                            src={slides[index].image}
                            alt="model"
                            className="relative z-10 h-[250px] sm:h-[350px] md:h-[450px] lg:h-[550px] object-contain drop-shadow-xl transition-transform duration-500 ease-out"
                        />
                    </div>
                </div>

                {/* Decorative Dots Bottom-Right */}
                <div className="absolute bottom-6 right-6 grid grid-cols-6 gap-1.5 opacity-30 hidden sm:grid">
                    {Array.from({ length: 24 }).map((_, i) => (
                        <span key={i} className="w-1.5 h-1.5 bg-white rounded-full"></span>
                    ))}
                </div>

                {/* Slider Navigation Dots */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3">
                    {slides.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setIndex(i)}
                            className={`w-6 h-1.5 rounded-full transition ${index === i ? "bg-white" : "bg-white/50"
                                }`}
                        ></button>
                    ))}
                </div>
            </div>


            {/* ================= TOP FEATURES ================= */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-16 grid grid-cols-1 md:grid-cols-3 gap-12">
                {/* Feature 1 */}
                <div className="flex items-start gap-4 sm:gap-6">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#b7e4e4] rounded-2xl flex items-center justify-center">
                        <Truck className="text-red-500" size={24} />
                    </div>
                    <div>
                        <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                            Fast Delivery
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-600 mt-1 sm:mt-2 leading-relaxed">
                            There are many variations of passages of Lorem Ipsum available.
                        </p>
                    </div>
                </div>

                {/* Feature 2 */}
                <div className="flex items-start gap-4 sm:gap-6">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#b7e4e4] rounded-2xl flex items-center justify-center">
                        <RefreshCcw className="text-yellow-500" size={24} />
                    </div>
                    <div>
                        <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                            100% Refund
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-600 mt-1 sm:mt-2 leading-relaxed">
                            There are many variations of passages of Lorem Ipsum available.
                        </p>
                    </div>
                </div>

                {/* Feature 3 */}
                <div className="flex items-start gap-4 sm:gap-6">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#b7e4e4] rounded-2xl flex items-center justify-center">
                        <ShieldCheck className="text-green-500" size={24} />
                    </div>
                    <div>
                        <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                            Premium Quality
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-600 mt-1 sm:mt-2 leading-relaxed">
                            There are many variations of passages of Lorem Ipsum available.
                        </p>
                    </div>
                </div>
            </section>

            {/* ================= PROMO CARDS ================= */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-14">
                {/* Card 1 */}
                <div
                    className="relative rounded-[22px] overflow-hidden p-6 sm:p-10 flex flex-col justify-between min-h-[280px]
                     transform transition-all duration-500 ease-out hover:scale-[1.03] hover:z-10
                     bg-cover bg-center"
                    style={{ backgroundImage: `url(${card1})` }}
                >
                    <div className="relative z-10">
                        <span className="text-xs sm:text-sm tracking-widest text-gray-700">
                            Up to 30% Off
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold text-[#1f3b5b] mt-2">
                            Best Fashion
                        </h2>
                        <button className="mt-4 sm:mt-6 text-sm sm:text-base font-semibold text-white">
                            GET IT NOW
                        </button>
                    </div>
                    <p className="relative z-10 text-xs sm:text-sm text-white/90 mt-2">
                        Lorem Ipsum is simply.
                    </p>
                </div>

                {/* Card 2 */}
                <div
                    className="relative rounded-[22px] overflow-hidden p-6 sm:p-10 flex flex-col justify-between min-h-[280px]
                     transform transition-all duration-500 ease-out hover:scale-[1.03] hover:z-10
                     bg-cover bg-center"
                    style={{ backgroundImage: `url(${card2})` }}
                >
                    <div className="relative z-10">
                        <span className="text-xs sm:text-sm tracking-widest text-white">
                            30% Off
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold text-white mt-2">
                            Premium Shoe
                        </h2>
                        <button className="mt-4 sm:mt-6 text-sm sm:text-base font-semibold text-white">
                            GET IT NOW
                        </button>
                    </div>
                    <p className="relative z-10 text-xs sm:text-sm text-white/90 mt-2">
                        Lorem Ipsum is simply.
                    </p>
                </div>

                {/* Card 3 */}
                <div
                    className="relative rounded-[22px] overflow-hidden p-6 sm:p-10 flex flex-col justify-between min-h-[280px]
                     transform transition-all duration-500 ease-out hover:scale-[1.03] hover:z-10
                     bg-cover bg-center"
                    style={{ backgroundImage: `url(${card3})` }}
                >
                    <div className="relative z-10">
                        <span className="text-xs sm:text-sm tracking-widest text-white">
                            10% Off
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold text-[#1f3b5b] mt-2">
                            Luxury Glass
                        </h2>
                        <button className="mt-4 sm:mt-6 text-sm sm:text-base font-semibold text-black">
                            GET IT NOW
                        </button>
                    </div>
                    <p className="relative z-10 text-xs sm:text-sm text-white/90 mt-2">
                        Lorem Ipsum is simply.
                    </p>
                </div>
            </section>


           {/* ================== BOTTOM SPACING ================== */}
{/* <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-28">
  <div className="text-center mb-12">
    <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1f3b5b]">
      Trending Categories 🔥
    </h2>
    <p className="text-sm sm:text-base text-gray-600 mt-3">
      Pick your vibe. We’ve got the drip.
    </p>
  </div>

  <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
    {["Streetwear", "Sneakers", "Accessories", "Glasses"].map((cat, i) => (
      <div
        key={i}
        className="rounded-2xl bg-[#b7e4e4] p-8 text-center cursor-pointer
                   transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
      >
        <h3 className="text-lg font-bold text-[#1f3b5b]">{cat}</h3>
        <p className="text-xs text-gray-700 mt-2">
          Explore collection →
        </p>
      </div>
    ))}
  </div>
</section>



<section className="max-w-7xl mx-auto px-4 sm:px-6 mt-28">
  <div className="flex justify-between items-center mb-10">
    <h2 className="text-3xl font-extrabold text-[#1f3b5b]">
      Featured Drops ✨
    </h2>
    <button className="text-sm font-semibold text-[#1f3b5b]">
      View All →
    </button>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
    {[1,2,3,4].map((_, i) => (
      <div
        key={i}
        className="bg-white rounded-2xl overflow-hidden shadow-md
                   hover:shadow-xl transition duration-300"
      >
        <div className="h-56 bg-[#b7e4e4] flex items-center justify-center">
          <span className="text-sm text-gray-600">Product Image</span>
        </div>
        <div className="p-5">
          <h4 className="font-semibold text-gray-900">
            Trendy Outfit
          </h4>
          <p className="text-xs text-gray-500 mt-1">
            Streetwear Edition
          </p>
          <div className="flex justify-between items-center mt-4">
            <span className="font-bold text-[#1f3b5b]">$49</span>
            <button className="text-xs font-semibold text-white bg-[#1f3b5b] px-4 py-1.5 rounded-full">
              Add
            </button>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>




<section className="max-w-7xl mx-auto px-4 sm:px-6 mt-32">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center">

    {[
      { title: "No Fake Drip", desc: "Only authentic & premium quality." },
      { title: "Fast AF Delivery", desc: "Because Gen-Z hates waiting." },
      { title: "Style > Trends", desc: "We set trends, not follow." }
    ].map((item, i) => (
      <div key={i}>
        <h3 className="text-xl font-bold text-[#1f3b5b]">
          {item.title}
        </h3>
        <p className="text-sm text-gray-600 mt-3">
          {item.desc}
        </p>
      </div>
    ))}

  </div>
</section>



<section className="max-w-7xl mx-auto px-4 sm:px-6 mt-32">
  <div className="text-center mb-12">
    <h2 className="text-3xl font-extrabold text-[#1f3b5b]">
      Loved by 10K+ Gen-Z 💙
    </h2>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
    {[1,2,3].map((_, i) => (
      <div
        key={i}
        className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition"
      >
        <p className="text-sm text-gray-600">
          “Best online store. Quality is insane 🔥”
        </p>
        <h4 className="mt-4 font-semibold text-[#1f3b5b]">
          @user{i+1}
        </h4>
      </div>
    ))}
  </div>
</section>


<section className="max-w-7xl mx-auto px-4 sm:px-6 mt-36 mb-32">
  <div className="rounded-[28px] bg-[#1f3b5b] text-white text-center py-20 px-6">
    <h2 className="text-3xl sm:text-4xl font-extrabold">
      Ready to Upgrade Your Style?
    </h2>
    <p className="text-sm sm:text-base text-white/80 mt-4">
      Join thousands of Gen-Z shoppers today.
    </p>
    <button className="mt-8 px-10 py-3 bg-white text-[#1f3b5b] font-semibold rounded-full hover:scale-105 transition">
      Shop Now
    </button>
  </div>
</section> */}




{/* ==================== SECTION 1 : LIQUID MORPH HERO STRIP ==================== */}
<section className="relative mt-32 overflow-hidden">
  <div className="absolute inset-0 bg-gradient-to-r from-cyan-300 via-teal-200 to-blue-300 animate-gradient"></div>

  <div className="relative z-10 max-w-7xl mx-auto px-6 py-28 text-center">
    <h2 className="text-5xl md:text-6xl font-extrabold text-[#0f172a] leading-tight animate-float">
      Fashion that <br /> moves with you
    </h2>

    <p className="mt-6 text-lg text-gray-700 animate-fadeUp">
      Designed for the generation that never stays still
    </p>

    <button className="mt-10 px-10 py-4 bg-black text-white rounded-full font-semibold
                       transition-all duration-500 hover:scale-125 hover:rotate-2">
      EXPLORE VIBE
    </button>
  </div>
</section>


{/* ==================== SECTION 2 : MAGNETIC FLOATING CARDS ==================== */}
<section className="max-w-7xl mx-auto px-6 mt-40 grid grid-cols-1 md:grid-cols-3 gap-16">
  {[ "Chaos", "Minimal", "Rebel" ].map((title, i) => (
    <div
      key={i}
      className="relative h-[360px] rounded-[32px] bg-white shadow-2xl
                 animate-cardFloat hover:animate-none
                 transition-all duration-700 hover:-rotate-6 hover:scale-110"
    >
      <div className="absolute inset-0 rounded-[32px] bg-gradient-to-br from-cyan-200 to-transparent opacity-40"></div>

      <div className="relative z-10 h-full flex flex-col justify-end p-8">
        <h3 className="text-3xl font-bold">{title}</h3>
        <span className="text-sm text-gray-500 mt-2">Tap the energy</span>
      </div>
    </div>
  ))}
</section>


{/* ==================== SECTION 3 : GEN-Z SCROLL REVEAL ==================== */}
<section className="mt-48 overflow-hidden">
  <div className="flex gap-20 animate-scrollX text-[8rem] md:text-[10rem] font-black text-gray-200 whitespace-nowrap">
    <span>STYLE</span>
    <span>ATTITUDE</span>
    <span>CONFIDENCE</span>
    <span>STYLE</span>
    <span>ATTITUDE</span>
  </div>
</section>


{/* ==================== SECTION 4 : DARK MODE STATEMENT ==================== */}
<section className="mt-40 bg-black py-32 text-center relative overflow-hidden">
  <div className="absolute inset-0 bg-gradient-to-br from-purple-600/30 to-transparent animate-pulseSlow"></div>

  <h2 className="relative z-10 text-4xl md:text-6xl font-extrabold text-white leading-tight">
    We don’t sell clothes. <br />
    <span className="text-gray-400">We sell confidence.</span>
  </h2>
</section>


{/* ==================== SECTION 5 : VIRAL CTA ==================== */}
<section className="mt-40 mb-40 max-w-6xl mx-auto px-6">
  <div className="relative rounded-[40px] p-20 bg-[#b7e4e4] overflow-hidden">
    <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/40 rounded-full animate-spinSlow"></div>
    <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/30 rounded-full animate-spinReverse"></div>

    <div className="relative z-10 text-center">
      <h2 className="text-4xl md:text-5xl font-extrabold text-[#1f3b5b]">
        Built for the bold.
      </h2>

      <button className="mt-10 px-12 py-4 bg-black text-white rounded-full
                         transition-all duration-700 hover:scale-125 hover:bg-[#1f3b5b]">
        JOIN THE WAVE
      </button>
    </div>
  </div>
</section>




            <br/>



        </section>
        </>
    );
}
