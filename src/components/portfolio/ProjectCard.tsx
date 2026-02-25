import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '../../data/mockData';
import { motion } from 'framer-motion';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <Link
      to={`/project/${project.id}`}
      className="group block relative overflow-hidden rounded-2xl bg-zinc-100 mb-6 lg:mb-12"
    >
      <div className="aspect-[4/5] overflow-hidden">
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          whileHover={{ scale: 1.05 }}
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
          <span className="text-white/60 text-xs font-medium tracking-widest uppercase mb-2 block">
            {project.category}
          </span>
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-white tracking-tight">
              {project.title}
            </h3>
            <div className="bg-white/20 backdrop-blur-md p-3 rounded-full border border-white/20">
              <ArrowUpRight className="text-white" size={20} />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 md:hidden px-2">
        <span className="text-zinc-400 text-xs font-medium tracking-widest uppercase block mb-1">
          {project.category}
        </span>
        <h3 className="text-xl font-bold text-zinc-900 tracking-tight">
          {project.title}
        </h3>
      </div>
    </Link>
  );
};

export default ProjectCard;