import React from 'react';
import { cn } from '../../lib/utils';

interface FilterBarProps {
  categories: string[];
  activeCategory: string;
  setActiveCategory: (category: string) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ categories, activeCategory, setActiveCategory }) => {
  return (
    <div className="flex flex-wrap items-center gap-3 mt-12 overflow-x-auto pb-4 scrollbar-hide">
      <button
        onClick={() => setActiveCategory('All')}
        className={cn(
          'px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border whitespace-nowrap',
          activeCategory === 'All'
            ? 'bg-black text-white border-black'
            : 'bg-white text-zinc-600 border-zinc-200 hover:border-black'
        )}
      >
        All Work
      </button>
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setActiveCategory(category)}
          className={cn(
            'px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border whitespace-nowrap',
            activeCategory === category
              ? 'bg-black text-white border-black'
              : 'bg-white text-zinc-600 border-zinc-200 hover:border-black'
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default FilterBar;