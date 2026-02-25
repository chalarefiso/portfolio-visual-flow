import React from 'react';
import { motion } from 'framer-motion';
import { awards } from '../../data/mockData';
import { Award } from 'lucide-react';

const Awards = () => {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <span className="text-blue-600 font-bold tracking-widest text-xs uppercase mb-4 block">Recognition</span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter">SELECTED AWARDS</h2>
          </div>
          <p className="text-zinc-500 max-w-sm">
            Proud to be recognized by leading industry platforms for excellence in design and innovation.
          </p>
        </div>

        <div className="border-t border-black/5">
          {awards.map((award, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group grid grid-cols-2 md:grid-cols-4 py-8 border-b border-black/5 items-center hover:bg-zinc-50 transition-colors px-4 -mx-4 rounded-lg"
            >
              <span className="text-zinc-400 font-mono text-sm">{award.year}</span>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Award size={18} />
                </div>
                <span className="font-bold tracking-tight text-zinc-900">{award.title}</span>
              </div>
              <span className="hidden md:block text-zinc-500">{award.organization}</span>
              <span className="hidden md:block text-right font-medium text-zinc-400 italic">"{award.project}"</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Awards;