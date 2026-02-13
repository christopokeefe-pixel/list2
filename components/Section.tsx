import React, { ReactNode } from 'react';

interface SectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

const Section: React.FC<SectionProps> = ({ id, className = "", children, title, subtitle }) => {
  return (
    <section id={id} className={`py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto ${className}`}>
      {(title || subtitle) && (
        <div className="mb-16 text-center max-w-2xl mx-auto">
          {subtitle && (
            <span className="text-indigo-600 font-semibold tracking-wider text-sm uppercase mb-2 block">
              {subtitle}
            </span>
          )}
          {title && (
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 relative inline-block">
              {title}
              <span className="absolute -bottom-2 left-0 w-full h-2 bg-indigo-200/50 rounded-full -z-10 transform -rotate-1"></span>
            </h2>
          )}
        </div>
      )}
      {children}
    </section>
  );
};

export default Section;