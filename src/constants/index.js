export const NAV_LINKS = [
  { label: 'Home',      href: '#home'      },
  { label: 'Programs',  href: '#programs'  },
  { label: 'Schedule',  href: '#schedule'  },
  { label: 'About',     href: '#about'     },
  { label: 'Trainers',  href: '#trainers'  },
  { label: 'Pricing',   href: '#pricing'   },
  { label: 'Contact',   href: '#contact'   },
];

export const STATS = [
  { value: '10K+', label: 'Active Members' },
  { value: '50+',  label: 'Expert Trainers' },
  { value: '98%',  label: 'Success Rate' },
  { value: '12yr', label: 'Excellence' },
];

export const PROGRAMS = [
  { emoji: '🏋️', tag: 'STRENGTH',   title: 'POWERLIFTING',   desc: 'Build raw strength with Olympic barbells, squat racks and elite coaching.',             color: 'cyan'   },
  { emoji: '🔥', tag: 'ENDURANCE',  title: 'HIIT & CARDIO',  desc: 'High-intensity intervals to torch fat and ignite your metabolism.',                     color: 'blue'   },
  { emoji: '🥊', tag: 'COMBAT',     title: 'BOXING & MMA',   desc: 'Combat conditioning that builds speed, agility and mental toughness.',                  color: 'violet' },
  { emoji: '🧘', tag: 'RECOVERY',   title: 'YOGA & MOBILITY',desc: 'Restore, recover and move better with expert-guided flow sessions.',                    color: 'cyan'   },
  { emoji: '⚡', tag: 'FUNCTIONAL', title: 'CROSSFIT',       desc: 'Constantly varied functional movements performed at high intensity.',                    color: 'blue'   },
  { emoji: '🚴', tag: 'CARDIO',     title: 'CYCLE STUDIO',   desc: 'Rhythm-based cycling classes with immersive music and lighting.',                       color: 'violet' },
];

export const TRAINERS = [
  { name: 'Arjun Sharma', role: 'Head of Strength',  exp: '12 years', spec: 'Powerlifting · Olympic Lifting', emoji: '💪' },
  { name: 'Priya Nair',   role: 'HIIT & Nutrition',  exp: '8 years',  spec: 'Fat Loss · Nutrition Planning',  emoji: '🔥' },
  { name: 'Rahul Verma',  role: 'Combat Coach',       exp: '10 years', spec: 'Boxing · MMA · Kickboxing',      emoji: '🥊' },
  { name: 'Sneha Patel',  role: 'Yoga & Recovery',    exp: '7 years',  spec: 'Mobility · Flexibility · Mind',  emoji: '🧘' },
];

export const PLANS = [
  {
    name: 'STARTER', price: '₹1,499', period: '/mo',
    features: ['Full Equipment Access', 'Locker Room', '2 Group Classes/mo', 'Free Wi-Fi', 'Basic App Access'],
    cta: 'Get Started', popular: false, color: 'border-white/10',
  },
  {
    name: 'PRO', price: '₹2,999', period: '/mo',
    features: ['All Starter Features', 'Unlimited Group Classes', '1 PT Session/mo', 'Nutrition Guide', 'AI Coach Access', 'Diet Planner'],
    cta: 'Go Pro', popular: true, color: 'border-cyan-400/40',
  },
  {
    name: 'ELITE', price: '₹5,499', period: '/mo',
    features: ['All Pro Features', 'Unlimited PT Sessions', 'Spa & Sauna', 'Priority Booking', 'Body Scan Monthly', 'Personalized AI Plan'],
    cta: 'Go Elite', popular: false, color: 'border-violet-500/30',
  },
];

export const TESTIMONIALS = [
  { name: 'Rohan Mehta',    role: 'Lost 22kg in 6 months',   text: 'PowerX completely transformed my life. The AI coach gave me a plan that actually worked for my Indian lifestyle and food preferences.', rating: 5 },
  { name: 'Ananya Singh',   role: 'Competitive Powerlifter',  text: 'Best gym in the city. The trainers are world-class and the equipment is top-notch. I hit my first 100kg squat here!', rating: 5 },
  { name: 'Vikram Rao',     role: 'Working Professional',     text: 'The AI diet planner is a game-changer. It suggests meals I actually eat every day. Lost 8kg without feeling like I am dieting.', rating: 5 },
  { name: 'Sneha Kulkarni', role: 'Gained 6kg Muscle Mass',   text: 'I was always scared of the gym but the trainers at PowerX made me feel so comfortable. In 4 months I have gained real strength and confidence.', rating: 5 },
  { name: 'Arjun Desai',    role: 'Marathon Runner',          text: 'The cardio and functional training here is next level. My 10K timing improved by 6 minutes in just 3 months of training at PowerX.', rating: 5 },
  { name: 'Priya Sharma',   role: 'Lost 14kg Post-Pregnancy', text: 'The coaches understood my situation and built a safe, effective plan. The nutrition guide and AI tools made everything so simple to follow.', rating: 5 },
];