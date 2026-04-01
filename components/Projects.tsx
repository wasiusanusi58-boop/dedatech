import React, { useState, useEffect, useRef } from 'react';
import { insforge } from '../lib/insforge.ts';
import { Project } from '../types.ts';
import { X, ExternalLink, ArrowRight, CheckCircle2, Activity, Users, BarChart3, Globe, Smartphone, MessageSquare, Zap, ShieldCheck, Code } from 'lucide-react';

const ICON_MAP: Record<string, any> = {
  Activity,
  Users,
  BarChart3,
  Globe,
  Smartphone,
  MessageSquare,
  Zap,
  ShieldCheck,
  Code
};

const Projects: React.FC = () => {
  const [projectsList, setProjectsList] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [visibleProjects, setVisibleProjects] = useState<string[]>([]);
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data, error } = await insforge.database.from('projects').select('*');
        if (error) throw error;

        // Map the stored icon names back to Lucide components
        const mappedProjects = (data || []).map(p => ({
          ...p,
          fullDescription: p.full_description,
          liveUrl: p.live_url,
          icon: ICON_MAP[p.icon_name] || Activity
        }));

        setProjectsList(mappedProjects);
      } catch (err) {
        console.error('Error fetching projects:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  useEffect(() => {
    if (projectsList.length === 0) return;

    observer.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('data-id');
          if (id) {
            setVisibleProjects((prev) => [...new Set([...prev, id])]);
          }
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.project-card');
    elements.forEach((el) => observer.current?.observe(el));

    return () => observer.current?.disconnect();
  }, [projectsList]);

  useEffect(() => {
    if (activeProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [activeProject]);

  // Handle Escape key to close modal
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };

    if (activeProject) {
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject]);

  return (
    <section id="work" className="py-32 relative bg-brand-slate overflow-hidden">
      {/* Decorative background grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#002147 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-24 text-center">
          <span className="inline-block px-4 py-1.5 bg-brand-navy/5 rounded-full text-[10px] font-black tracking-[0.2em] text-brand-navy uppercase mb-6">
            Portfolio
          </span>
          <h3 className="text-4xl md:text-6xl font-display font-black text-brand-navy tracking-tighter">
            Selected <span className="gradient-text">Works</span>
          </h3>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-brand-accent border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projectsList.map((project, index) => {
              const isVisible = visibleProjects.includes(project.id);

              return (
                <div
                  key={project.id}
                  data-id={project.id}
                  onClick={() => setActiveProject(project)}
                  className={`project-card group relative bg-white border border-brand-border p-10 h-full flex flex-col cursor-pointer rounded-[2.5rem]
                    transition-all duration-[800ms] cubic-bezier(0.16, 1, 0.3, 1) transform
                    ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-20 scale-95'}
                    hover:-translate-y-4 hover:scale-[1.03] hover:shadow-[0_48px_96px_-16px_rgba(0,26,51,0.18)] hover:border-brand-accent/40
                  `}
                  style={{ transitionDelay: `${index * 120}ms` }}
                >
                  {/* Icon Header */}
                  <div className="mb-10 flex items-start justify-between">
                    <div className="p-5 bg-brand-navy/5 rounded-3xl text-brand-navy group-hover:bg-brand-navy group-hover:text-white group-hover:scale-110 transition-all duration-500 ease-out shadow-sm group-hover:shadow-lg group-hover:shadow-brand-navy/20">
                      {React.createElement(project.icon, { size: 32, strokeWidth: 1.5 })}
                    </div>
                    <span className="text-[10px] font-black text-gray-300 font-mono group-hover:text-brand-accent transition-colors">
                      REF_0{index + 1}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h4 className="text-2xl font-display font-black text-brand-navy mb-3 transition-colors group-hover:text-brand-navy">
                      {project.title}
                    </h4>
                    <p className="text-[9px] text-brand-accent mb-6 font-black uppercase tracking-[0.2em]">
                      {project.category}
                    </p>
                    <p className="text-gray-500 leading-relaxed text-sm mb-8 font-medium line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Footer Link */}
                  <div className="pt-8 border-t border-brand-border flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {project.tags.slice(0, 3).map(tag => (
                        <div key={tag} className="w-8 h-8 rounded-full bg-brand-slate border-2 border-white flex items-center justify-center text-[8px] font-black text-brand-navy shadow-sm overflow-hidden" title={tag}>
                          <span className="opacity-60">{tag.charAt(0)}</span>
                        </div>
                      ))}
                    </div>
                    <span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-brand-navy opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                      Explore <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
          <div
            className="absolute inset-0 bg-brand-navy/90 backdrop-blur-2xl transition-opacity duration-500"
            onClick={() => setActiveProject(null)}
          />

          <div className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[3rem] shadow-2xl animate-in fade-in zoom-in-95 duration-500 flex flex-col">
            <button
              onClick={() => setActiveProject(null)}
              className="absolute top-8 right-8 p-3 text-gray-400 hover:text-brand-navy bg-brand-slate rounded-full hover:bg-brand-border transition-all z-20 group"
              aria-label="Close modal"
            >
              <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
            </button>

            <div className="p-10 md:p-16">
              <div className="flex flex-col md:flex-row md:items-center gap-10 mb-16">
                <div className="w-24 h-24 p-6 bg-brand-navy text-white rounded-[2rem] shadow-2xl shadow-brand-navy/20 flex-shrink-0">
                  {React.createElement(activeProject.icon, { size: '100%', strokeWidth: 1.5 })}
                </div>
                <div>
                  <span className="text-xs font-black uppercase tracking-widest text-brand-accent mb-2 block">{activeProject.category}</span>
                  <h2 className="text-4xl md:text-5xl font-display font-black text-brand-navy tracking-tighter">
                    {activeProject.title}
                  </h2>
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 bg-brand-navy text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-xl hover:bg-brand-accent hover:text-brand-navy transition-all duration-300 group w-fit"
                    >
                      <ExternalLink size={14} className="group-hover:rotate-12 transition-transform" />
                      View Live Site
                    </a>
                  )}
                </div>
              </div>

              <div className="grid lg:grid-cols-5 gap-16">
                <div className="lg:col-span-3 space-y-10">
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-6">Strategic Overview</h4>
                    <p className="text-lg text-gray-600 leading-relaxed font-light">
                      {activeProject.fullDescription}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {activeProject.tags.map(tag => (
                      <span key={tag} className="px-4 py-2 bg-brand-slate border border-brand-border rounded-xl text-[10px] font-bold text-brand-navy uppercase tracking-wider">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-2">
                  <div className="p-8 bg-brand-slate border border-brand-border rounded-[2.5rem]">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-8">Core Challenges Solved</h4>
                    <ul className="space-y-6">
                      {activeProject.challenges.map((challenge, i) => (
                        <li key={i} className="flex gap-4">
                          <CheckCircle2 size={18} className="text-brand-accent flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-600 leading-relaxed font-medium">{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;