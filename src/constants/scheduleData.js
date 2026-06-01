export const SCHEDULE = {
  Mon: [
    { time: '06:00', name: 'PowerLifting',   trainer: 'Arjun Sharma',  duration: 60, type: 'STRENGTH',   spots: 12, booked: 8  },
    { time: '08:00', name: 'HIIT & Cardio',  trainer: 'Priya Nair',    duration: 45, type: 'ENDURANCE',  spots: 20, booked: 15 },
    { time: '10:00', name: 'Yoga & Mobility',trainer: 'Sneha Patel',   duration: 60, type: 'RECOVERY',   spots: 15, booked: 6  },
    { time: '17:00', name: 'Boxing & MMA',   trainer: 'Rahul Verma',   duration: 60, type: 'COMBAT',     spots: 10, booked: 10 },
    { time: '19:00', name: 'CrossFit',       trainer: 'Arjun Sharma',  duration: 45, type: 'FUNCTIONAL', spots: 16, booked: 12 },
  ],
  Tue: [
    { time: '06:00', name: 'CrossFit',       trainer: 'Arjun Sharma',  duration: 45, type: 'FUNCTIONAL', spots: 16, booked: 9  },
    { time: '08:00', name: 'Yoga & Mobility',trainer: 'Sneha Patel',   duration: 60, type: 'RECOVERY',   spots: 15, booked: 11 },
    { time: '10:00', name: 'Cycle Studio',   trainer: 'Priya Nair',    duration: 45, type: 'CARDIO',     spots: 20, booked: 18 },
    { time: '17:00', name: 'PowerLifting',   trainer: 'Arjun Sharma',  duration: 60, type: 'STRENGTH',   spots: 12, booked: 7  },
    { time: '19:00', name: 'Boxing & MMA',   trainer: 'Rahul Verma',   duration: 60, type: 'COMBAT',     spots: 10, booked: 8  },
  ],
  Wed: [
    { time: '06:00', name: 'HIIT & Cardio',  trainer: 'Priya Nair',    duration: 45, type: 'ENDURANCE',  spots: 20, booked: 20 },
    { time: '08:00', name: 'PowerLifting',   trainer: 'Arjun Sharma',  duration: 60, type: 'STRENGTH',   spots: 12, booked: 10 },
    { time: '10:00', name: 'Boxing & MMA',   trainer: 'Rahul Verma',   duration: 60, type: 'COMBAT',     spots: 10, booked: 5  },
    { time: '17:00', name: 'Yoga & Mobility',trainer: 'Sneha Patel',   duration: 60, type: 'RECOVERY',   spots: 15, booked: 9  },
    { time: '19:00', name: 'Cycle Studio',   trainer: 'Priya Nair',    duration: 45, type: 'CARDIO',     spots: 20, booked: 14 },
  ],
  Thu: [
    { time: '06:00', name: 'CrossFit',       trainer: 'Arjun Sharma',  duration: 45, type: 'FUNCTIONAL', spots: 16, booked: 13 },
    { time: '08:00', name: 'HIIT & Cardio',  trainer: 'Priya Nair',    duration: 45, type: 'ENDURANCE',  spots: 20, booked: 17 },
    { time: '10:00', name: 'PowerLifting',   trainer: 'Arjun Sharma',  duration: 60, type: 'STRENGTH',   spots: 12, booked: 4  },
    { time: '17:00', name: 'Boxing & MMA',   trainer: 'Rahul Verma',   duration: 60, type: 'COMBAT',     spots: 10, booked: 9  },
    { time: '19:00', name: 'Yoga & Mobility',trainer: 'Sneha Patel',   duration: 60, type: 'RECOVERY',   spots: 15, booked: 7  },
  ],
  Fri: [
    { time: '06:00', name: 'PowerLifting',   trainer: 'Arjun Sharma',  duration: 60, type: 'STRENGTH',   spots: 12, booked: 11 },
    { time: '08:00', name: 'Yoga & Mobility',trainer: 'Sneha Patel',   duration: 60, type: 'RECOVERY',   spots: 15, booked: 15 },
    { time: '10:00', name: 'HIIT & Cardio',  trainer: 'Priya Nair',    duration: 45, type: 'ENDURANCE',  spots: 20, booked: 16 },
    { time: '17:00', name: 'Cycle Studio',   trainer: 'Priya Nair',    duration: 45, type: 'CARDIO',     spots: 20, booked: 20 },
    { time: '19:00', name: 'CrossFit',       trainer: 'Arjun Sharma',  duration: 45, type: 'FUNCTIONAL', spots: 16, booked: 14 },
  ],
  Sat: [
    { time: '07:00', name: 'Boxing & MMA',   trainer: 'Rahul Verma',   duration: 90, type: 'COMBAT',     spots: 10, booked: 10 },
    { time: '09:00', name: 'CrossFit',       trainer: 'Arjun Sharma',  duration: 60, type: 'FUNCTIONAL', spots: 16, booked: 16 },
    { time: '11:00', name: 'Yoga & Mobility',trainer: 'Sneha Patel',   duration: 60, type: 'RECOVERY',   spots: 15, booked: 8  },
    { time: '15:00', name: 'HIIT & Cardio',  trainer: 'Priya Nair',    duration: 45, type: 'ENDURANCE',  spots: 20, booked: 12 },
    { time: '17:00', name: 'Cycle Studio',   trainer: 'Priya Nair',    duration: 45, type: 'CARDIO',     spots: 20, booked: 11 },
  ],
  Sun: [
    { time: '08:00', name: 'Yoga & Mobility',trainer: 'Sneha Patel',   duration: 90, type: 'RECOVERY',   spots: 15, booked: 5  },
    { time: '10:00', name: 'PowerLifting',   trainer: 'Arjun Sharma',  duration: 60, type: 'STRENGTH',   spots: 12, booked: 6  },
    { time: '16:00', name: 'HIIT & Cardio',  trainer: 'Priya Nair',    duration: 45, type: 'ENDURANCE',  spots: 20, booked: 9  },
  ],
};

export const CLASS_TYPES = ['ALL', 'STRENGTH', 'ENDURANCE', 'COMBAT', 'RECOVERY', 'FUNCTIONAL', 'CARDIO'];

export const TYPE_COLORS = {
  STRENGTH:   { bg: 'bg-cyan-400/10',    border: 'border-cyan-400/25',    text: 'text-cyan-400',    dot: 'bg-cyan-400'    },
  ENDURANCE:  { bg: 'bg-blue-500/10',    border: 'border-blue-500/25',    text: 'text-blue-400',    dot: 'bg-blue-400'    },
  COMBAT:     { bg: 'bg-red-500/10',     border: 'border-red-500/25',     text: 'text-red-400',     dot: 'bg-red-400'     },
  RECOVERY:   { bg: 'bg-violet-500/10',  border: 'border-violet-500/25',  text: 'text-violet-400',  dot: 'bg-violet-400'  },
  FUNCTIONAL: { bg: 'bg-amber-500/10',   border: 'border-amber-500/25',   text: 'text-amber-400',   dot: 'bg-amber-400'   },
  CARDIO:     { bg: 'bg-emerald-500/10', border: 'border-emerald-500/25', text: 'text-emerald-400', dot: 'bg-emerald-400' },
};