import { Zap, Instagram, Youtube, Twitter, ArrowUp } from 'lucide-react';
import { NAV_LINKS } from '../../constants';
import { scrollToSection } from '../../utils';

const SOCIAL = [
  { Icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  { Icon: Youtube,   href: 'https://youtube.com',   label: 'YouTube'   },
  { Icon: Twitter,   href: 'https://twitter.com',   label: 'Twitter'   },
];

function Footer() {
  const go = (href) => scrollToSection(href.replace('#',''));
  return (
    <footer className="relative px-4 sm:px-6 pt-14 sm:pt-16 pb-8"
      style={{ background: 'linear-gradient(to bottom, #060810, #03040d)' }}>

      {/* Top gradient divider */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(34,211,238,0.4), rgba(123,47,255,0.4), transparent)' }} />

      {/* Subtle glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at top, rgba(34,211,238,0.04), transparent 70%)' }} />

      <div className="max-w-7xl mx-auto relative">

        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-10 mb-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                <Zap size={15} className="text-white fill-white" />
              </div>
              <span className="font-display font-extrabold text-lg tracking-tight text-white">
                POWER<span className="gradient-text">X</span>
              </span>
            </div>
            <p className="font-body text-slate-500 text-sm leading-relaxed mb-6 max-w-[210px]">
              Premium fitness club in Kolhapur.<br />Forge your legend every single day.
            </p>
            <div className="flex gap-2.5">
              {SOCIAL.map(({ Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl border border-white/8 flex items-center justify-center text-slate-500 transition-all duration-300"
                  style={{ background: 'rgba(255,255,255,0.03)' }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'rgba(34,211,238,0.4)';
                    e.currentTarget.style.color = '#22d3ee';
                    e.currentTarget.style.background = 'rgba(34,211,238,0.08)';
                    e.currentTarget.style.boxShadow = '0 0 16px rgba(34,211,238,0.15)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                    e.currentTarget.style.color = 'rgb(100,116,139)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}>
                  <Icon size={15} strokeWidth={1.8} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.18em] mb-5 flex items-center gap-2">
              <span className="w-3 h-px bg-cyan-400/50 inline-block" />
              Quick Links
            </p>
            <div className="flex flex-col gap-2.5">
              {NAV_LINKS.map(l => (
                <button key={l.label} onClick={() => go(l.href)}
                  className="text-left text-sm font-body text-slate-500 hover:text-white transition-colors w-fit group flex items-center gap-2">
                  <span className="w-0 group-hover:w-2 h-px bg-cyan-400 transition-all duration-200 inline-block" />
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.18em] mb-5 flex items-center gap-2">
              <span className="w-3 h-px bg-cyan-400/50 inline-block" />
              Contact
            </p>
            <div className="flex flex-col gap-3 font-body text-slate-500 text-sm">
              {[
                'Shiroli Pulachi, Kolhapur 416122',
                'Maharashtra, India',
                '+91 98765 43210',
                'hello@powerxgym.in',
                'Mon–Sat 5AM–11PM',
              ].map(item => (
                <span key={item} className="hover:text-slate-300 transition-colors cursor-default">{item}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="relative pt-6">
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.06), transparent)' }} />
          <div className="flex items-center justify-between gap-3">
            <div className="w-8 hidden xs:block shrink-0" />
            <p className="font-body text-slate-600 text-xs text-center flex-1 tracking-wide">
              © 2026 PowerX Gym. All rights reserved.
            </p>
            <button onClick={() => go('home')} aria-label="Back to top"
              className="w-8 h-8 shrink-0 rounded-xl border border-white/8 flex items-center justify-center text-slate-500 transition-all duration-300"
              style={{ background: 'rgba(255,255,255,0.03)' }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(34,211,238,0.4)';
                e.currentTarget.style.color = '#22d3ee';
                e.currentTarget.style.background = 'rgba(34,211,238,0.08)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                e.currentTarget.style.color = 'rgb(100,116,139)';
                e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
              }}>
              <ArrowUp size={14} strokeWidth={2} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
export default Footer;