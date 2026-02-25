import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { projects } from '../data/mockData';

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-4xl font-black mb-4">Project Not Found</h1>
        <p className="text-zinc-500 mb-8">The project you're looking for doesn't exist.</p>
        <Link to="/" className="px-8 py-4 bg-black text-white rounded-full font-bold">Back to Projects</Link>
      </div>
    );
  }

  const nextProject = projects.find(p => parseInt(p.id) === (parseInt(project.id) % projects.length) + 1);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-32 pb-24 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <Link to="/" className="inline-flex items-center space-x-2 text-zinc-500 hover:text-black mb-12 transition-colors">
          <ArrowLeft size={18} />
          <span className="font-bold tracking-tighter uppercase text-xs">All Projects</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          <div>
            <span className="text-blue-600 font-bold tracking-widest text-xs uppercase mb-4 block">{project.category}</span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8">{project.title}</h1>
            <p className="text-xl md:text-2xl text-zinc-500 leading-relaxed max-w-xl">
              {project.description}
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-8 self-end border-t border-black/5 pt-12">
            <div>
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Client</h4>
              <p className="font-bold text-zinc-900">{project.client}</p>
            </div>
            <div>
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Year</h4>
              <p className="font-bold text-zinc-900">{project.year}</p>
            </div>
            <div>
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Role</h4>
              <p className="font-bold text-zinc-900">{project.role}</p>
            </div>
            <div>
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Deliverables</h4>
              <p className="font-bold text-zinc-900">Digital Experience</p>
            </div>
          </div>
        </div>

        <div className="w-full aspect-video rounded-[2.5rem] overflow-hidden mb-24">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-32">
          <div>
            <h3 className="text-2xl font-black tracking-tight mb-6">The Challenge</h3>
            <p className="text-zinc-600 text-lg leading-relaxed">
              {project.challenge}
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-black tracking-tight mb-6">The Solution</h3>
            <p className="text-zinc-600 text-lg leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        <div className="border-t border-black/5 pt-20 flex flex-col items-center text-center">
          <span className="text-zinc-400 font-bold tracking-widest text-xs uppercase mb-6 block">Next Project</span>
          {nextProject && (
            <Link 
              to={`/project/${nextProject.id}`}
              className="group"
            >
              <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-8 group-hover:text-blue-600 transition-colors">
                {nextProject.title}
              </h2>
              <div className="inline-flex items-center space-x-3 bg-zinc-100 px-8 py-5 rounded-full font-bold group-hover:bg-black group-hover:text-white transition-all">
                <span>View Next Project</span>
                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </div>
            </Link>
          )}
        </div>
      </div>
    </motion.main>
  );
};

export default ProjectDetail;