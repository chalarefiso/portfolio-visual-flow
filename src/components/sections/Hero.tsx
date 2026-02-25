import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center px-6 pt-32 pb-20">
      <div className="absolute top-0 right-0 -z-10 w-2/3 h-2/3 opacity-20 pointer-events-none">
        <img
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/aa3f40e4-0228-424b-9974-ec5890e13e88/hero-bg-1d6c880c-1772000174476.webp"
          alt="Abstract background"
          className="w-full h-full object-cover rounded-bl-full"
        />
      </div>

      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-4xl"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-xs font-bold tracking-widest uppercase mb-8">
            Digital Creator & Designer
          </span>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-zinc-900 leading-[1.05] mb-8">
            CREATIVE <br />
            <span className="text-blue-600 italic">PRECISION</span> <br />
            FOR MODERN BRANDS
          </h1>
          <p className="text-xl md:text-2xl text-zinc-500 max-w-2xl leading-relaxed mb-12">
            Specializing in building immersive digital experiences through minimalist design and cutting-edge technology.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <button className="w-full sm:w-auto px-8 py-5 bg-black text-white rounded-full font-bold flex items-center justify-center space-x-3 hover:bg-zinc-800 transition-all transform hover:scale-105">
              <span>View Case Studies</span>
              <ArrowRight size={20} />
            </button>
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-zinc-200 overflow-hidden">
                  <img
                    src={`https://i.pravatar.cc/100?img=${i + 15}`}
                    alt="Happy client"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
              <div className="pl-6 text-zinc-400 font-medium">
                50+ projects delivered
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;