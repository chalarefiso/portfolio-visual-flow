import React, { useState, useMemo } from 'react';
import Hero from '../components/sections/Hero';
import FilterBar from '../components/portfolio/FilterBar';
import MasonryGrid from '../components/portfolio/MasonryGrid';
import Awards from '../components/sections/Awards';
import Testimonials from '../components/sections/Testimonials';
import { projects } from '../data/mockData';
import { motion } from 'framer-motion';

const Home = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = Array.from(new Set(projects.map((p) => p.category)));

  const filteredProjects = useMemo(() => {
    return activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      
      <section className="px-6 py-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8">
          <div>
            <span className="text-blue-600 font-bold tracking-widest text-xs uppercase mb-4 block">Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter">PROJECTS</h2>
          </div>
          <FilterBar
            categories={categories}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />
        </div>
        
        <MasonryGrid projects={filteredProjects} />
      </section>

      <Awards />
      <Testimonials />
    </motion.main>
  );
};

export default Home;