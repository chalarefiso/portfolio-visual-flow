import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Twitter } from 'lucide-react';

const About = () => {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-32 pb-24 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-blue-600 font-bold tracking-widest text-xs uppercase mb-4 block">About the Artist</span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-[0.9]">
              DESIGNING <br />
              <span className="text-zinc-300 italic">MEANINGFUL</span> <br />
              CONNECTIONS
            </h1>
            <p className="text-xl text-zinc-500 leading-relaxed mb-8">
              With over 8 years of experience in the creative industry, I've had the privilege of working with global brands and ambitious startups to craft digital products and visual identities that stand the test of time.
            </p>
            <p className="text-xl text-zinc-500 leading-relaxed mb-12">
              My philosophy is simple: good design is invisible. It should feel natural, intuitive, and most importantly, it should solve real problems while looking breathtakingly beautiful.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a 
                href="/resume.pdf" 
                download 
                className="inline-flex items-center space-x-3 bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-zinc-800 transition-all"
              >
                <span>Download CV</span>
                <Download size={18} />
              </a>
              <div className="flex items-center space-x-4">
                <a href="#" className="p-4 bg-zinc-50 rounded-full hover:bg-zinc-100 transition-colors"><Linkedin size={20} /></a>
                <a href="#" className="p-4 bg-zinc-50 rounded-full hover:bg-zinc-100 transition-colors"><Twitter size={20} /></a>
                <a href="#" className="p-4 bg-zinc-50 rounded-full hover:bg-zinc-100 transition-colors"><Github size={20} /></a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
              <img
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/aa3f40e4-0228-424b-9974-ec5890e13e88/profile-photo-4d7e536e-1772000174100.webp"
                alt="Profile Portrait"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[2rem] border border-black/5 shadow-2xl hidden md:block">
              <p className="text-zinc-400 font-bold tracking-widest text-[10px] uppercase mb-4">Core Expertise</p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                  <span className="font-bold text-zinc-900">UI/UX Strategy</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                  <span className="font-bold text-zinc-900">Art Direction</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                  <span className="font-bold text-zinc-900">Brand Identity</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-black/5 pt-24">
          <div>
            <h3 className="text-2xl font-black mb-6">Clients</h3>
            <ul className="space-y-4 text-zinc-500 font-medium">
              <li>Apple</li>
              <li>Nike</li>
              <li>Airbnb</li>
              <li>Dropbox</li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-black mb-6">Expertise</h3>
            <ul className="space-y-4 text-zinc-500 font-medium">
              <li>User Interface Design</li>
              <li>Brand Strategy</li>
              <li>Mobile Development</li>
              <li>Interaction Design</li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-black mb-6">Talks</h3>
            <ul className="space-y-4 text-zinc-500 font-medium">
              <li>Config 2023 - SF</li>
              <li>Awwwards Conf - Berlin</li>
              <li>Design Matters - Tokyo</li>
              <li>OFFF - Barcelona</li>
            </ul>
          </div>
        </div>
      </div>
    </motion.main>
  );
};

export default About;