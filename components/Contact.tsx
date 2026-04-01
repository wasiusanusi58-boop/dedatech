import React, { useState } from 'react';
import { SOCIAL_LINKS, PROFILE_IMAGE_URL } from '../constants.ts';
import { Smartphone, MessageSquare, ArrowUpRight, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { insforge } from '../lib/insforge.ts';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const { error } = await insforge.database.from('contact_submissions').insert([formData]);

      if (error) throw error;

      setStatus('success');
      setStatusMessage('Message sent successfully! I will get back to you soon.');
      setFormData({ name: '', email: '', message: '' });

      setTimeout(() => setStatus('idle'), 5000);
    } catch (err: any) {
      console.error('Submission error:', err);
      setStatus('error');
      setStatusMessage(err.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <section id="contact" className="py-32 bg-white text-brand-navy relative overflow-hidden border-t border-brand-border">
      <div className="max-w-4xl mx-auto px-6 relative z-10">

        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 mb-8">
            <div className="w-8 h-px bg-brand-accent"></div>
            <span className="text-[10px] font-black tracking-[0.4em] text-brand-accent uppercase">Collaborate</span>
            <div className="w-8 h-px bg-brand-accent"></div>
          </div>
          <h3 className="text-5xl md:text-7xl font-display font-black tracking-tighter mb-8 leading-[0.9]">
            Let's Engineer <br />
            <span className="gradient-text">Social Impact.</span>
          </h3>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed font-medium">
            I thrive at the intersection of disruptive technology and human-centric design. Reach out for strategic consultations.
          </p>
        </div>

        {/* Contact Form Section */}
        <div className="bg-brand-slate border border-brand-border rounded-[2.5rem] p-10 mb-20 max-w-2xl mx-auto shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-2">Your Name</label>
                <input
                  required
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full px-6 py-4 bg-white border border-brand-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-all font-medium text-brand-navy"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-2">Email Address</label>
                <input
                  required
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full px-6 py-4 bg-white border border-brand-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-all font-medium text-brand-navy"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-2">Message</label>
              <textarea
                required
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                placeholder="How can we collaborate?"
                className="w-full px-6 py-4 bg-white border border-brand-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-all font-medium text-brand-navy resize-none"
              />
            </div>

            <button
              disabled={status === 'submitting'}
              type="submit"
              className="w-full group px-8 py-5 bg-brand-navy text-white rounded-2xl font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-brand-accent transition-all duration-500 shadow-xl shadow-brand-navy/10 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  Sending...
                </>
              ) : (
                <>
                  Engage Workflow <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </>
              )}
            </button>

            {status !== 'idle' && status !== 'submitting' && (
              <div className={`flex items-center gap-3 p-4 rounded-xl text-xs font-bold ${status === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>
                {status === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                {statusMessage}
              </div>
            )}
          </form>
        </div>

        {/* Action Cards */}
        <div className="grid sm:grid-cols-2 gap-6 mb-24 max-w-2xl mx-auto">
          <a
            href="https://wa.me/2348160839344"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-1 bg-brand-slate border border-brand-border rounded-[2.5rem] transition-all duration-500 hover:shadow-2xl hover:shadow-brand-accent/10"
          >
            <div className="bg-white rounded-[2.2rem] p-10 flex flex-col items-center text-center h-full">
              <div className="p-5 bg-brand-navy text-white rounded-3xl group-hover:scale-110 group-hover:bg-brand-accent transition-all duration-500 mb-8 shadow-xl">
                <MessageSquare size={36} strokeWidth={1.5} />
              </div>
              <p className="font-black text-gray-400 uppercase tracking-[0.2em] text-[9px] mb-2">WhatsApp Direct</p>
              <span className="text-2xl font-display font-black text-brand-navy group-hover:text-brand-accent transition-colors flex items-center gap-2">
                Connect Chat <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </div>
          </a>

          <a
            href="tel:07044134888"
            className="group p-1 bg-brand-slate border border-brand-border rounded-[2.5rem] transition-all duration-500 hover:shadow-2xl hover:shadow-brand-accent/10"
          >
            <div className="bg-white rounded-[2.2rem] p-10 flex flex-col items-center text-center h-full">
              <div className="p-5 bg-brand-navy text-white rounded-3xl group-hover:scale-110 group-hover:bg-brand-accent transition-all duration-500 mb-8 shadow-xl">
                <Smartphone size={36} strokeWidth={1.5} />
              </div>
              <p className="font-black text-gray-400 uppercase tracking-[0.2em] text-[9px] mb-2">Primary Line</p>
              <span className="text-2xl font-display font-black text-brand-navy group-hover:text-brand-accent transition-colors flex items-center gap-2">
                Dial Founder <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </div>
          </a>
        </div>

        {/* Footer Branding Bar */}
        <div className="pt-20 border-t border-brand-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-brand-border shadow-lg rotate-3 hover:rotate-0 transition-transform duration-500">
                <img src={PROFILE_IMAGE_URL} alt="David" className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-display font-black text-brand-navy text-xl leading-none">David Sanusi</h4>
                <p className="text-[10px] font-bold text-brand-accent uppercase tracking-widest mt-2">Principal, DeDa Technologies</p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-6">
              {SOCIAL_LINKS.filter(link => !['WhatsApp', 'Mobile'].includes(link.platform)).map(link => {
                const IconComponent = link.icon;
                return (
                  <a
                    key={link.platform}
                    href={link.url}
                    className="group flex items-center gap-3 text-[10px] font-black text-brand-navy hover:text-brand-accent transition-all uppercase tracking-[0.2em]"
                  >
                    <div className="p-3 bg-brand-slate rounded-xl group-hover:bg-brand-navy group-hover:text-white transition-all">
                      <IconComponent size={16} />
                    </div>
                    <span className="hidden sm:inline">{link.platform}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-24 text-center">
          <p className="text-[9px] font-black text-gray-300 uppercase tracking-[0.5em]">
            &copy; {new Date().getFullYear()} David Sanusi — DeDa Technologies — Innovating for Good
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;