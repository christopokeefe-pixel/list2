import React from 'react';
import { RESUME_DATA } from '../constants';
import Icon from './Icon';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-200/40 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-indigo-200/40 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="text-center md:text-left space-y-8 order-2 md:order-1">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 border border-indigo-100 shadow-sm backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-sm font-medium text-slate-600">Available for Freelance</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight">
            Hello, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
              {RESUME_DATA.name}
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 max-w-lg mx-auto md:mx-0 leading-relaxed">
            {RESUME_DATA.bio}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
             <a href="#contact" className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-semibold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 flex items-center justify-center gap-2">
               Contact Me <Icon name="ChevronRight" size={18} />
             </a>
             <a href="#" className="px-8 py-4 bg-white text-slate-800 border border-slate-200 rounded-2xl font-semibold hover:bg-slate-50 transition-all shadow-lg shadow-slate-200/50 flex items-center justify-center gap-2 group">
               <Icon name="Download" size={18} className="group-hover:-translate-y-1 transition-transform" /> 
               Resume
             </a>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-6 pt-4">
            {RESUME_DATA.socials.map((social) => (
              <a 
                key={social.platform} 
                href={social.url} 
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-indigo-600 transition-colors p-2 hover:bg-indigo-50 rounded-xl"
              >
                <Icon name={social.iconName} size={24} />
              </a>
            ))}
          </div>
        </div>

        {/* Visual Content */}
        <div className="order-1 md:order-2 flex justify-center relative">
          <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px]">
             {/* Decorative Circles */}
             <div className="absolute inset-0 border-2 border-dashed border-slate-200 rounded-full animate-[spin_30s_linear_infinite]"></div>
             <div className="absolute inset-4 border border-indigo-100 rounded-full"></div>
             
             {/* Image Card */}
             <div className="absolute inset-8 rounded-[3rem] overflow-hidden shadow-2xl shadow-indigo-500/20 bg-white rotate-3 hover:rotate-0 transition-all duration-700 ease-out z-10">
                <img 
                  src={RESUME_DATA.avatarUrl} 
                  alt={RESUME_DATA.name} 
                  className="w-full h-full object-cover"
                />
             </div>
             
             {/* Floating Badge */}
             <div className="absolute -bottom-4 -left-4 z-20 glass-card p-4 rounded-2xl shadow-lg flex items-center gap-3 animate-bounce" style={{ animationDuration: '3s' }}>
               <div className="bg-indigo-100 p-2 rounded-xl text-indigo-600">
                 <Icon name="Code2" size={24} />
               </div>
               <div>
                 <p className="text-xs text-slate-500 font-medium">Experience</p>
                 <p className="text-lg font-bold text-slate-800">7+ Years</p>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;