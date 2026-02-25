import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import ContactForm from '../components/sections/ContactForm';

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-32"
    >
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9]">
          SAY <span className="text-blue-600">HELLO</span>
        </h1>
        <p className="text-2xl text-zinc-500 max-w-2xl leading-relaxed">
          I'm always open to new opportunities, collaborations, or just a friendly chat about design.
        </p>
      </div>
      <ContactForm />
    </motion.main>
  );
};

export default Contact;