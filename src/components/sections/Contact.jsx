import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const INFO = [
  { Icon: MapPin, label: 'Address', val: 'Shiroli Pulachi, Kolhapur — 416122, Maharashtra' },
  { Icon: Phone,  label: 'Phone',   val: '+91 98765 43210' },
  { Icon: Mail,   label: 'Email',   val: 'hello@powerxgym.in' },
  { Icon: Clock,  label: 'Hours',   val: 'Mon–Sat 5AM–11PM · Sun 6AM–9PM' },
];

function Contact() {
  const { ref, visible } = useScrollAnimation();
  const [form, setForm]     = useState({ name:'', email:'', phone:'', interest:'', message:'' });
  const [status, setStatus] = useState('idle'); // idle | sending | success

  const handle = async (e) => {
    e.preventDefault();
    setStatus('sending');
    await new Promise(resolve => setTimeout(resolve, 1500));
    setStatus('success');
    setForm({ name:'', email:'', phone:'', interest:'', message:'' });
    setTimeout(() => setStatus('idle'), 5000);
  };

  const inputCls = "w-full bg-white/5 border border-white/10 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-white font-body placeholder:text-slate-600 transition-colors focus:outline-none focus:border-cyan-400/40";

  return (
    <section id="contact" className="section-pad section-pad-last relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader tag="Get In Touch" title="JOIN" highlight="POWERX" center />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-start">

          {/* Info */}
          <motion.div ref={ref} initial={{ opacity:0, x:-30 }}
            animate={visible ? { opacity:1, x:0 } : {}} transition={{ duration:0.6 }}>
            <h3 className="text-lg sm:text-xl font-display font-bold mb-6 text-white uppercase tracking-wide">Visit Us Today</h3>
            <div className="flex flex-col gap-4">
              {INFO.map(({ Icon, label, val }) => (
                <div key={label} className="flex gap-3 items-start">
                  <div className="w-10 h-10 shrink-0 rounded-xl glass border border-white/8 flex items-center justify-center">
                    <Icon size={16} className="text-cyan-400" strokeWidth={1.8} />
                  </div>
                  <div>
                    <p className="text-[9px] sm:text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-0.5">{label}</p>
                    <p className="font-body text-slate-300" style={{ fontSize:'clamp(0.8rem,1.5vw,0.9rem)' }}>{val}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div initial={{ opacity:0, x:30 }}
            animate={visible ? { opacity:1, x:0 } : {}} transition={{ duration:0.6, delay:0.15 }}>
            <form onSubmit={handle} className="glass rounded-2xl p-4 sm:p-6 border border-white/8 flex flex-col gap-3 sm:gap-4">
              <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
                {[['name','Name','Rahul Sharma'],['email','Email','rahul@email.com']].map(([k,l,p]) => (
                  <div key={k}>
                    <label className="block text-[9px] sm:text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1.5">{l}</label>
                    <input required type={k==='email'?'email':'text'} placeholder={p}
                      value={form[k]} onChange={e => setForm(f => ({...f,[k]:e.target.value}))}
                      className={inputCls} style={{ fontSize:'clamp(0.8rem,1.5vw,0.92rem)' }} />
                  </div>
                ))}
              </div>
              <div>
                <label className="block text-[9px] sm:text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1.5">Phone</label>
                <input type="text" placeholder="+91 98765 43210"
                  value={form.phone} onChange={e => setForm(f => ({...f,phone:e.target.value}))}
                  className={inputCls} style={{ fontSize:'clamp(0.8rem,1.5vw,0.92rem)' }} />
              </div>
              <div>
                <label className="block text-[9px] sm:text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1.5">Interested In</label>
                <select value={form.interest} onChange={e => setForm(f => ({...f,interest:e.target.value}))}
                  className={inputCls} style={{ fontSize:'clamp(0.8rem,1.5vw,0.92rem)' }}>
                  <option value="">Select a plan...</option>
                  <option>Starter — ₹1,499/mo</option>
                  <option>Pro — ₹2,999/mo</option>
                  <option>Elite — ₹5,499/mo</option>
                  <option>Personal Training</option>
                  <option>General Enquiry</option>
                </select>
              </div>
              <div>
                <label className="block text-[9px] sm:text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1.5">Message</label>
                <textarea rows={4} placeholder="Tell us about your fitness goals..."
                  value={form.message} onChange={e => setForm(f => ({...f,message:e.target.value}))}
                  className={`${inputCls} resize-none`} style={{ fontSize:'clamp(0.8rem,1.5vw,0.92rem)' }} />
              </div>

              <motion.button type="submit" whileTap={{ scale:0.97 }}
                disabled={status === 'sending'}
                className={`w-full py-3 sm:py-3.5 rounded-xl font-display font-bold text-sm tracking-widest uppercase flex items-center justify-center gap-2 transition-all ${
                  status === 'success'
                    ? 'bg-green-500/20 border border-green-500/40 text-green-400'
                    : status === 'sending'
                    ? 'opacity-60 bg-gradient-to-r from-cyan-500 to-blue-600 text-white cursor-not-allowed'
                    : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                }`}>
                {status === 'success' ? (
                  <><CheckCircle size={16} strokeWidth={2}/> Sent! We'll reach out soon.</>
                ) : status === 'sending' ? (
                  <><motion.span animate={{rotate:360}} transition={{repeat:Infinity,duration:1,ease:'linear'}}
                    className="block w-4 h-4 border-2 border-white/30 border-t-white rounded-full"/> Sending...</>
                ) : (
                  <><Send size={16} strokeWidth={2}/> Send Message</>
                )}
              </motion.button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
export default Contact;