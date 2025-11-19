
import React from 'react';
import { PROJECTS } from '../../constants';
import AnimatedSection from './AnimatedSection';
import type { Project } from '../../types';


const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <div className="group overflow-hidden rounded-sm cursor-pointer">
        <img src={project.imageUrl} alt={project.title} className="w-full h-72 object-cover transform group-hover:scale-105 transition-transform duration-500" />
        <div className="p-6 bg-white">
            <p className="text-sm text-[#B18E6A] uppercase tracking-widest mb-1">{project.category}</p>
            <h3 className="text-2xl font-serif font-bold text-[#343434]">{project.title}</h3>
            <p className="text-gray-600 mt-2">{project.description}</p>
        </div>
    </div>
  );
};

const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="py-20 md:py-32 bg-[#F8F5F2]">
      <div className="container mx-auto px-6">
        <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold font-serif text-center mb-12">Featured Work</h2>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <AnimatedSection key={project.id} delay={`delay-${(index % 3) * 200}`}>
                <ProjectCard project={project} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
