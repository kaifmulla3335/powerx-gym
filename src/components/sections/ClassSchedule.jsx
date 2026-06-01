import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Calendar, Filter } from 'lucide-react';
import { SCHEDULE, CLASS_TYPES, TYPE_COLORS } from '../../constants/scheduleData';
import SectionHeader from '../ui/SectionHeader';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/* ── Custom Dropdown ──────────────────────────────────────── */
function Dropdown({ value, onChange, options, icon: Icon, label }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative flex-1">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between gap-2 glass border border-white/10 rounded-xl px-3.5 py-3 text-left transition-all hover:border-cyan-400/30"
        style={{ minWidth: 0 }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <Icon size={14} className="text-cyan-400 shrink-0" strokeWidth={2} />
          <div className="min-w-0">
            <p className="text-[9px] font-mono text-slate-500 uppercase tracking-widest leading-none mb-0.5">{label}</p>
            <p className="text-sm font-display font-bold text-white truncate">{value}</p>
          </div>
        </div>
        <ChevronDown size={14} className={`text-slate-500 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
            {/* Menu */}
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.97 }}
              transition={{ duration: 0.15 }}
              className="absolute top-full left-0 right-0 mt-1.5 z-20 rounded-xl border border-white/10 overflow-hidden shadow-2xl shadow-black/50"
              style={{ background: '#0d1120' }}
            >
              {options.map(opt => (
                <button key={opt} onClick={() => { onChange(opt); setOpen(false); }}
                  className={`w-full flex items-center justify-between px-4 py-3 text-sm font-display font-semibold transition-colors text-left ${
                    value === opt
                      ? 'text-cyan-400 bg-cyan-400/8'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}>
                  {opt}
                  {value === opt && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── SpotBar ──────────────────────────────────────────────── */
function SpotBar({ booked, spots }) {
  const pct   = Math.round((booked / spots) * 100);
  const full  = booked >= spots;
  const hot   = pct >= 80;
  const color = full ? 'bg-red-400' : hot ? 'bg-amber-400' : 'bg-cyan-400';
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-[9px] font-mono text-slate-500">
          {full ? '🔴 FULL' : hot ? `⚠️ ${spots - booked} left` : `✅ ${spots - booked} spots`}
        </span>
        <span className="text-[9px] font-mono text-slate-500">{booked}/{spots}</span>
      </div>
      <div className="h-1 bg-white/8 rounded-full overflow-hidden">
        <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.6 }}
          className={`h-full rounded-full ${color}`} />
      </div>
    </div>
  );
}

/* ── ClassCard ────────────────────────────────────────────── */
function ClassCard({ cls, i }) {
  const [booked, setBooked] = useState(false);
  const c    = TYPE_COLORS[cls.type] || TYPE_COLORS.STRENGTH;
  const full = cls.booked >= cls.spots;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
      className={`rounded-2xl p-3 sm:p-4 border ${c.bg} ${c.border} transition-all`}>
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
            <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${c.dot}`} />
            <span className={`text-[9px] font-mono font-bold tracking-widest ${c.text}`}>{cls.type}</span>
          </div>
          <h4 className="text-sm font-display font-extrabold text-white leading-tight truncate">{cls.name}</h4>
          <p className="text-[10px] text-slate-500 mt-0.5 truncate">{cls.trainer}</p>
        </div>
        <div className="text-right shrink-0">
          <p className="text-sm sm:text-base font-display font-extrabold text-white">{cls.time}</p>
          <p className="text-[9px] text-slate-500 font-mono">{cls.duration}min</p>
        </div>
      </div>

      <SpotBar booked={cls.booked + (booked ? 1 : 0)} spots={cls.spots} />

      <motion.button whileTap={{ scale: 0.96 }}
        onClick={() => !full && setBooked(v => !v)}
        disabled={full && !booked}
        className={`mt-3 w-full py-2 rounded-xl text-[10px] sm:text-xs font-display font-bold tracking-wider transition-all ${
          booked
            ? 'bg-cyan-400/20 text-cyan-400 border border-cyan-400/30'
            : full
            ? 'bg-white/4 text-slate-600 border border-white/8 cursor-not-allowed'
            : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20'
        }`}>
        {booked ? '✓ Booked!' : full ? 'Class Full' : 'Book Now'}
      </motion.button>
    </motion.div>
  );
}

/* ── Main Section ─────────────────────────────────────────── */
function ClassSchedule() {
  const today  = DAYS[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1];
  const [day,    setDay]    = useState(today);
  const [filter, setFilter] = useState('ALL');
  const { ref, visible } = useScrollAnimation();

  const classes = (SCHEDULE[day] || []).filter(c => filter === 'ALL' || c.type === filter);

  return (
    <section id="schedule" className="section-pad relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader tag="Weekly Timetable" title="CLASS" highlight="SCHEDULE" center />

        <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={visible ? { opacity: 1, y: 0 } : {}}>

          {/* ── MOBILE: two dropdowns side by side ── */}
          <div className="flex gap-3 mb-5 sm:hidden">
            <Dropdown
              value={day}
              onChange={setDay}
              options={DAYS}
              icon={Calendar}
              label="Day"
            />
            <Dropdown
              value={filter}
              onChange={setFilter}
              options={CLASS_TYPES}
              icon={Filter}
              label="Filter"
            />
          </div>

          {/* ── DESKTOP: tabs row ── */}
          <div className="hidden sm:block">
            {/* Day tabs */}
            <div className="flex gap-2 justify-center mb-3 flex-wrap">
              {DAYS.map(d => (
                <button key={d} onClick={() => setDay(d)}
                  className={`px-4 sm:px-5 py-2.5 rounded-xl font-display font-bold text-xs sm:text-sm transition-all whitespace-nowrap ${
                    day === d
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                      : 'glass border border-white/8 text-slate-400 hover:border-cyan-400/30 hover:text-white'
                  } ${d === today ? 'ring-1 ring-cyan-400/40' : ''}`}>
                  {d}
                  {d === today && <span className="ml-1.5 text-[8px] text-cyan-400 font-mono">TODAY</span>}
                </button>
              ))}
            </div>

            {/* Filter chips */}
            <div className="flex gap-2 justify-center mb-5 flex-wrap">
              {CLASS_TYPES.map(t => {
                const c = TYPE_COLORS[t];
                return (
                  <button key={t} onClick={() => setFilter(t)}
                    className={`px-3 py-1.5 rounded-full text-[10px] font-mono font-bold tracking-widest transition-all whitespace-nowrap border ${
                      filter === t
                        ? t === 'ALL'
                          ? 'bg-white/15 text-white border-white/20'
                          : `${c.bg} ${c.text} ${c.border}`
                        : 'bg-white/4 text-slate-500 border-white/8 hover:border-white/20 hover:text-slate-300'
                    }`}>
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Class grid */}
          <AnimatePresence mode="wait">
            <motion.div key={day + filter}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              {classes.length === 0 ? (
                <div className="text-center py-16 text-slate-600">
                  <p className="text-4xl mb-3">🏋️</p>
                  <p className="text-sm font-mono">No classes for this filter</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                  {classes.map((cls, i) => (
                    <ClassCard key={`${day}-${cls.time}-${cls.name}`} cls={cls} i={i} />
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Legend */}
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            {[
              { color: 'bg-cyan-400',  label: 'Available' },
              { color: 'bg-amber-400', label: 'Almost Full' },
              { color: 'bg-red-400',   label: 'Full' },
            ].map(({ color, label }) => (
              <div key={label} className="flex items-center gap-1.5">
                <div className={`w-2 h-2 rounded-full ${color}`} />
                <span className="text-[10px] text-slate-500 font-mono">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
export default ClassSchedule;