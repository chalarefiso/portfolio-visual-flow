import React from 'react';
import { motion } from 'framer-motion';
import { testimonials } from '../../data/mockData';
import { Quote } from 'lucide-react';

const Testimonials = () => {
  return (
    <section className="py-24 px-6 bg-zinc-900 text-white rounded-[2rem] mx-4 md:mx-6 my-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <span className="text-blue-400 font-bold tracking-widest text-xs uppercase mb-4 block">Kind Words</span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter">CLIENT EXPERIENCES</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-zinc-800/50 p-10 rounded-3xl border border-white/5 relative"
            >
              <Quote className="absolute top-8 right-8 text-blue-400/20" size={60} />
              <p className="text-xl md:text-2xl font-medium leading-relaxed mb-8 italic">
                "{item.text}"
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-zinc-700 flex items-center justify-center font-bold text-blue-400">
                  {item.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-lg">{item.author}</h4>
                  <p className="text-zinc-400 text-sm">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;