import React from 'react';
import { NavLink } from 'react-router-dom';
import { Instagram, Twitter, Linkedin, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-zinc-50 border-t border-black/5 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-bold tracking-tighter mb-6">STUDIO.</h2>
            <p className="text-zinc-500 max-w-sm mb-8 leading-relaxed">
              Creating digital experiences that blend artistic vision with functional excellence. Based in New York, working globally.
            </p>
            <div className="flex space-x-5">
              <a href="#" className="p-2 bg-white rounded-full border border-black/5 hover:border-blue-600 hover:text-blue-600 transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-white rounded-full border border-black/5 hover:border-blue-600 hover:text-blue-600 transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="p-2 bg-white rounded-full border border-black/5 hover:border-blue-600 hover:text-blue-600 transition-all">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-6">Explore</h3>
            <ul className="space-y-4 text-zinc-600">
              <li><NavLink to="/" className="hover:text-blue-600 transition-colors">Work</NavLink></li>
              <li><NavLink to="/about" className="hover:text-blue-600 transition-colors">About</NavLink></li>
              <li><NavLink to="/contact" className="hover:text-blue-600 transition-colors">Contact</NavLink></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-6">Office</h3>
            <address className="not-italic text-zinc-600 space-y-4">
              <p>123 Creative Way<br />New York, NY 10001</p>
              <p>hello@studio-creative.com</p>
            </address>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-black/5">
          <p className="text-zinc-400 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} STUDIO. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 text-zinc-400 hover:text-black transition-colors text-sm group"
          >
            <span>Back to top</span>
            <div className="p-2 bg-zinc-100 rounded-full group-hover:bg-zinc-200 transition-colors">
              <ArrowUp size={14} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;