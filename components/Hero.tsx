import React from 'react';
import { ArrowRight, MapPin, Sparkles } from 'lucide-react';
import { PROFILE_IMAGE_URL } from '../constants.ts';

const Hero: React.FC = () => {
  return (
    <section className="min-h-[95vh] flex items-center pt-24 pb-16 relative overflow-hidden bg-white">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-brand-slate/50 to-transparent pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-[500px] h-[500px] bg-brand-accent/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-brand-navy/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center w-full relative z-10">
        <div className="order-2 lg:order-1 space-y-8 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-brand-navy/5 rounded-full bg-brand-slate/80 text-brand-navy text-[10px] font-black tracking-widest uppercase shadow-sm backdrop-blur-sm">
            <Sparkles size={12} className="text-brand-accent animate-pulse" />
            Leading AI Innovation & Strategy
          </div>

          <h1 className="text-6xl md:text-8xl font-display font-black leading-[0.85] text-brand-navy tracking-tighter">
            Architecting <br />
            <span className="gradient-text">Intelligent</span><br />
            Futures.
          </h1>

          <p className="text-lg md:text-xl text-gray-500 max-w-lg leading-relaxed font-medium">
            David Sanusi designs high-impact digital ecosystems. Specialized in transforming complex data into scalable AI solutions for global healthcare, sports, and workforce sectors.
          </p>

          <div className="flex flex-wrap gap-4 pt-6">
            <a
              href="#work"
              className="group flex items-center gap-3 bg-brand-navy text-white px-8 py-4 rounded-2xl font-bold transition-all duration-300 shadow-xl shadow-brand-navy/10 hover:bg-brand-navyLight hover:scale-[1.02] active:scale-[0.98]"
            >
              Explore Solutions
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 px-8 py-4 rounded-2xl font-bold border-2 border-brand-navy/5 text-brand-navy bg-white transition-all duration-300 hover:border-brand-accent/30 hover:bg-brand-slate hover:scale-[1.02] active:scale-[0.98]"
            >
              Work Together
            </a>
          </div>
        </div>

        <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[440px] group">
            {/* Elegant Outer Frame */}
            <div className="absolute inset-0 border-[0.5px] border-brand-navy/10 translate-x-4 translate-y-4 rounded-[3rem] z-0 transition-transform duration-700 group-hover:translate-x-2 group-hover:translate-y-2" />

            {/* Image Container with Custom Mask */}
            <div className="relative z-10 w-full aspect-[4/5] overflow-hidden bg-brand-slate rounded-[3rem] shadow-[0_40px_80px_-20px_rgba(0,26,51,0.12)] border border-brand-border">
              <img
                src={PROFILE_IMAGE_URL}
                alt="David Sanusi - AI Innovator"
                className="w-full h-full object-cover object-top transition-all duration-1000 ease-out group-hover:scale-105 group-hover:brightness-110"

              />

              {/* Aesthetic Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/40 via-transparent to-transparent pointer-events-none opacity-60" />
            </div>

            {/* Minimal Identity Badge */}
            <div className="absolute -bottom-6 left-6 right-6 bg-white p-5 rounded-2xl shadow-2xl border border-brand-border flex items-center justify-between z-20 transition-transform duration-500 group-hover:-translate-y-2">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-brand-navy rounded-xl text-brand-accent">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Solutions Architect</p>
                  <p className="text-brand-navy font-display font-black text-base">David Sanusi</p>
                </div>
              </div>
              <div className="text-right hidden sm:block">
                <p className="text-[10px] font-black text-brand-accent uppercase tracking-tighter">DeDa Tech</p>
                <div className="h-0.5 w-8 bg-brand-accent ml-auto mt-1 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;