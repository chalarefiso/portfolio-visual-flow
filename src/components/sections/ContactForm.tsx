import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, Mail, MapPin } from 'lucide-react';
import { toast } from 'sonner';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Project Inquiry',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Message sent! I will get back to you soon.');
    setFormData({ name: '', email: '', subject: 'Project Inquiry', message: '' });
  };

  return (
    <section className="py-24 px-6 bg-white" id="contact">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="text-blue-600 font-bold tracking-widest text-xs uppercase mb-4 block">Get in touch</span>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-[0.9]">
              LET'S START <br />
              <span className="text-zinc-300">SOMETHING</span> <br />
              NEW TOGETHER
            </h2>
            
            <div className="space-y-8 mt-12">
              <div className="flex items-start space-x-6">
                <div className="p-4 bg-zinc-50 rounded-2xl text-blue-600">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900 mb-1">Email us</h4>
                  <p className="text-zinc-500">hello@studio-creative.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="p-4 bg-zinc-50 rounded-2xl text-blue-600">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900 mb-1">Call us</h4>
                  <p className="text-zinc-500">+1 (555) 000-0000</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="p-4 bg-zinc-50 rounded-2xl text-blue-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900 mb-1">Office</h4>
                  <p className="text-zinc-500">123 Creative Way, New York, NY</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-zinc-50 p-8 md:p-12 rounded-[2.5rem] border border-black/5"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-900 ml-1">Full Name</label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full bg-white border border-black/5 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-900 ml-1">Email Address</label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full bg-white border border-black/5 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-zinc-900 ml-1">Subject</label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-white border border-black/5 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                >
                  <option>Project Inquiry</option>
                  <option>Collaboration</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-zinc-900 ml-1">Message</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your project..."
                  className="w-full bg-white border border-black/5 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-5 bg-black text-white rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-zinc-800 transition-all group"
              >
                <span>Send Message</span>
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;