import React from 'react';
import { ABOUT_TEXT, PHILOSOPHY_TEXT, PROFILE_IMAGE_URL } from '../constants.ts';
import { Zap, ShieldCheck, Microscope, BrainCircuit, Workflow, Globe } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-20">

          {/* Section Title & Executive Summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-32">
              <span className="text-xs font-black tracking-[0.4em] text-brand-accent uppercase mb-8 block">Executive Profile</span>

              {/* Profile Image in About Section */}
              <div className="relative mb-12 group max-w-[320px]">
                <div className="absolute -inset-4 bg-brand-slate rounded-[2.5rem] -z-10 group-hover:scale-105 transition-transform duration-500"></div>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-brand-border bg-brand-slate shadow-xl group-hover:shadow-2xl transition-all duration-500">
                  <img
                    src={PROFILE_IMAGE_URL}
                    alt="David Sanusi"
                    className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000 ease-in-out"

                  />
                  {/* Modern Overlay Pattern */}
                  <div className="absolute inset-0 opacity-10 group-hover:opacity-0 transition-opacity duration-700 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#001A33 1px, transparent 0)', backgroundSize: '12px 12px' }} />
                </div>

                {/* Floating Stat */}
                <div className="absolute -right-8 bottom-12 bg-brand-navy p-5 rounded-2xl shadow-xl border border-brand-navyLight group-hover:translate-x-2 transition-transform duration-500">
                  <p className="text-brand-accent text-2xl font-display font-black leading-none">100%</p>
                  <p className="text-[8px] text-white/60 font-black uppercase tracking-[0.2em] mt-1">Impact-Driven</p>
                </div>
              </div>

              <h3 className="text-4xl md:text-5xl font-display font-black text-brand-navy mb-8 tracking-tighter leading-[1.1]">
                Turning Data into <br /><span className="gradient-text">Practical Magic</span>.
              </h3>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed font-light">
                {ABOUT_TEXT}
              </p>
              <div className="p-8 bg-brand-slate rounded-3xl border-l-8 border-brand-accent">
                <p className="text-lg text-brand-navy leading-relaxed font-bold italic opacity-80">
                  "{PHILOSOPHY_TEXT}"
                </p>
              </div>
            </div>
          </div>

          {/* Core Expertise Cards */}
          <div className="lg:col-span-7 space-y-16">
            <div>
              <div className="flex items-center gap-4 mb-10">
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-navy/30">Strategic Pillars</h4>
                <div className="h-px flex-1 bg-brand-border"></div>
              </div>

              <div className="grid sm:grid-cols-2 gap-8">
                {EXPERTISE.map((item, idx) => (
                  <div key={idx} className="p-10 bg-white border border-brand-border rounded-[2.5rem] hover:border-brand-accent/40 hover:shadow-2xl hover:shadow-brand-navy/5 transition-all duration-500 group relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                      <item.icon size={80} strokeWidth={1} />
                    </div>
                    <div className="p-4 bg-brand-navy/5 rounded-2xl text-brand-navy w-fit mb-8 group-hover:bg-brand-navy group-hover:text-white group-hover:rotate-[10deg] transition-all duration-500">
                      <item.icon size={32} />
                    </div>
                    <h5 className="text-brand-navy font-display font-black text-xl mb-4">{item.title}</h5>
                    <p className="text-sm text-gray-500 leading-relaxed font-medium">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievement Footer */}
            <div className="p-12 bg-brand-navy rounded-[3rem] text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
                <div className="space-y-2">
                  <div className="text-4xl font-display font-black text-brand-accent">95%+</div>
                  <div className="text-[9px] font-black uppercase tracking-[0.2em] text-white/40">Treatment Adherence</div>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl font-display font-black text-brand-accent">AI</div>
                  <div className="text-[9px] font-black uppercase tracking-[0.2em] text-white/40">First Solutions</div>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl font-display font-black text-brand-accent">100+</div>
                  <div className="text-[9px] font-black uppercase tracking-[0.2em] text-white/40">Communities Impacted</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const EXPERTISE = [
  {
    title: "Health Informatics",
    icon: Microscope,
    desc: "Implementing automated medication reminders and data analytics to optimize TB, HIV, and maternal health outcomes globally."
  },
  {
    title: "Intelligent Systems",
    icon: BrainCircuit,
    desc: "Building autonomous evaluation engines and NLP-powered tools that redefine workforce strategy and organizational growth."
  },
  {
    title: "Performance Analytics",
    icon: Workflow,
    desc: "Integrating predictive models in sports to enhance talent identification and refine tactical execution through deep data."
  },
  {
    title: "Social Innovation",
    icon: Globe,
    desc: "Designing tools at the intersection of technology and social impact to solve complex challenges in education and community development."
  }
];

export default About;