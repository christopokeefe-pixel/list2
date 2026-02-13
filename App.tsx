import React, { useState, useEffect } from 'react';
import { RESUME_DATA } from './constants';
import Icon from './components/Icon';
import Hero from './components/Hero';
import Section from './components/Section';
import AIChatWidget from './components/AIChatWidget';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-indigo-100 selection:text-indigo-900 font-sans">
      {/* Navbar */}
      <nav 
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          scrolled ? 'bg-white/80 backdrop-blur-lg shadow-sm py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
            Lumina.
          </a>
          <div className="hidden md:flex gap-8 items-center text-sm font-medium text-slate-600">
            {['About', 'Experience', 'Projects', 'Skills'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="hover:text-indigo-600 transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <a href="#contact" className="px-5 py-2.5 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition shadow-lg shadow-slate-900/20">
              Let's Talk
            </a>
          </div>
        </div>
      </nav>

      <main>
        <Hero />

        {/* Experience Section */}
        <Section id="experience" title="Work Experience" subtitle="My Journey">
          <div className="relative space-y-12">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-indigo-100 hidden md:block"></div>

            {RESUME_DATA.experience.map((job, index) => (
              <div key={job.id} className={`flex flex-col md:flex-row gap-8 items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="flex-1 w-full group">
                  <div className="glass-card p-8 rounded-3xl hover:shadow-xl hover:shadow-indigo-100/50 transition-all duration-300 border-l-4 border-l-indigo-500 hover:-translate-y-1">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-slate-800">{job.role}</h3>
                        <p className="text-indigo-600 font-medium">{job.company}</p>
                      </div>
                      <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-lg">
                        {job.period}
                      </span>
                    </div>
                    <p className="text-slate-600 mb-6 leading-relaxed text-sm">
                      {job.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {job.technologies.map(tech => (
                        <span key={tech} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md">
                          #{tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Timeline Dot */}
                <div className="relative hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-white border-4 border-indigo-100 z-10 shrink-0">
                  <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full"></div>
                </div>

                <div className="flex-1 hidden md:block"></div>
              </div>
            ))}
          </div>
        </Section>

        {/* Projects Section */}
        <Section id="projects" title="Featured Projects" subtitle="Portfolio" className="bg-white/50">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {RESUME_DATA.projects.map((project) => (
              <div key={project.id} className="group rounded-3xl overflow-hidden bg-white shadow-lg shadow-slate-200/50 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 border border-slate-100 flex flex-col h-full">
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-indigo-900/10 group-hover:bg-indigo-900/0 transition-colors z-10"></div>
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <a href={project.link} className="absolute top-4 right-4 z-20 bg-white/90 p-2 rounded-full opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-white text-indigo-600">
                    <Icon name="ExternalLink" size={18} />
                  </a>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-500 text-sm mb-6 flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-medium rounded-full border border-indigo-100">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Skills Section */}
        <Section id="skills" title="Technical Arsenal" subtitle="Capabilities">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {RESUME_DATA.skills.map((category, idx) => (
              <div key={category.category} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:border-indigo-200 transition-all hover:-translate-y-1">
                <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-4">
                  {idx === 0 && <Icon name="Code2" />}
                  {idx === 1 && <Icon name="Palette" />}
                  {idx === 2 && <Icon name="Terminal" />}
                  {idx === 3 && <Icon name="Sparkles" />}
                </div>
                <h3 className="font-bold text-slate-800 mb-4">{category.category}</h3>
                <ul className="space-y-3">
                  {category.skills.map(skill => (
                    <li key={skill} className="flex items-center gap-2 text-sm text-slate-600">
                      <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></div>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* Contact Section */}
        <Section id="contact" className="pb-32">
          <div className="glass-card-dark rounded-[3rem] p-12 text-center relative overflow-hidden text-white">
            <div className="absolute top-0 left-0 w-full h-full bg-indigo-600/20 blur-3xl -z-10"></div>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to create something amazing?</h2>
            <p className="text-indigo-100 mb-8 max-w-xl mx-auto text-lg">
              I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <a 
              href={`mailto:${RESUME_DATA.email}`}
              className="inline-flex items-center gap-2 bg-white text-indigo-900 px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-transform shadow-xl shadow-indigo-900/50"
            >
              <Icon name="Mail" />
              Say Hello
            </a>

            <div className="mt-12 flex justify-center gap-6 opacity-70">
               {RESUME_DATA.socials.map((social) => (
                 <a key={social.platform} href={social.url} className="hover:text-white hover:opacity-100 transition">
                    <Icon name={social.iconName} size={24} />
                 </a>
               ))}
            </div>
          </div>
        </Section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-500 py-8 text-center text-sm border-t border-slate-800">
        <p>&copy; {new Date().getFullYear()} {RESUME_DATA.name}. All rights reserved.</p>
        <p className="mt-2 opacity-50">Built with React, Tailwind & Gemini AI</p>
      </footer>

      {/* AI Chat Widget */}
      <AIChatWidget />
    </div>
  );
}

export default App;