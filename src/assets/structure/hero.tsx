export default function Hero() { 
    // Using an inline style to ensure the image and gradient parse perfectly without compiler bugs
    const sectionStyle = {
        backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.5), rgba(38, 48, 26, 0.5)), url('/IMAGES/hens.jpg')`
    };

    return ( 
        <section 
            style={sectionStyle}
            className="relative min-h-[400px] md:h-screen bg-cover bg-center flex items-center px-4 md:px-12" 
        >
            <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full relative z-10">
                
                {/* Left Side: Typography and Call to Action */}
                <div>
                    <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight">Pure. Gentle.</h1>
                    <h1 className="text-5xl md:text-7xl font-serif text-white mb-6">Silkies.</h1>
                    <p className="text-base md:text-lg text-gray-200 mb-8 max-w-md leading-relaxed">
                        Premium Silkie chickens, hatching eggs, and chicks raised with love and care.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <button className="bg-[#1e2b15] text-white hover:bg-[#2a3d1e] font-medium py-3 px-6 rounded-full transition-colors text-sm">
                            Shop Now →
                        </button>
                        <button className="bg-transparent text-white border border-white hover:bg-white/10 font-medium py-3 px-6 rounded-full transition-colors text-sm">
                            About Our Farm
                        </button>
                    </div>
                </div>

                {/* Right Side: Reference-Matched Review Card */}
                <div className="justify-self-center lg:justify-self-end w-full max-w-sm">
                    {/* The Main Card Container */}
                    <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/20 text-gray-800">
                        
                        {/* Top Section: Avatars and Floating Score */}
                        <div className="flex items-center justify-between mb-4">
                            {/* Overlapping Avatar Group */}
                            <div className="flex -space-x-3 overflow-hidden">
                                <img className="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover" src="IMAGES/c1.jpg" alt="Customer 1" />
                                <img className="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover" src="IMAGES/c2.jpg" alt="Customer 2" />
                                <img className="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover" src="IMAGES/c3.jpg" alt="Customer 3" />
                                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-[#1e2b15] text-white text-xs font-bold ring-2 ring-white">
                                    +500
                                </div>
                            </div>

                            {/* Floating Rating Badge */}
                            <div className="bg-[#1e2b15] text-white px-2.5 py-1 rounded-full flex items-center gap-1 text-xs font-semibold shadow-sm">
                                <span>4.9</span>
                                <span className="text-yellow-400">★</span>
                            </div>
                        </div>

                        {/* Middle Section: Testimonial Text */}
                        <div className="mb-4">
                            <h3 className="font-bold text-sm text-gray-900 mb-1">Loved by 500+ Customers</h3>
                            <p className="text-xs text-gray-600 italic leading-relaxed">
                                "Healthy birds, beautiful eggs, and excellent service!"
                            </p>
                            <span className="block text-[10px] font-medium text-gray-400 mt-1 not-italic">— Sarah J.</span>
                        </div>

                        {/* Bottom Section: Action Icons */}
                        <div className="flex items-center gap-4 pt-3 border-t border-gray-200/60 text-gray-500 text-xs">
                            <button className="flex items-center gap-1 hover:text-red-500 transition-colors">
                                <span>👍</span> Like
                            </button>
                            <button className="flex items-center gap-1 hover:text-blue-500 transition-colors">
                                <span>🐥</span> Share
                            </button>
                            <button className="flex items-center gap-1 hover:text-yellow-600 transition-colors ml-auto">
                                <span>🗂️</span> Save
                            </button>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    ); 
}
