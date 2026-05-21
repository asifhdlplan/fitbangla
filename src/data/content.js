export const DEFAULT_HABITS = [
  { id: 'water', label: 'Drank 3L water', emoji: '💧' },
  { id: 'steps', label: 'Walked 8,000+ steps', emoji: '👟' },
  { id: 'no-sugar', label: 'No sugary drinks', emoji: '🚫🥤' },
  { id: 'veggies', label: 'Ate vegetables', emoji: '🥦' },
  { id: 'sleep', label: 'Slept 7+ hours', emoji: '😴' },
  { id: 'no-junk', label: 'No junk food', emoji: '🍔' },
  { id: 'exercise', label: 'Exercised 30 mins', emoji: '🏋️' },
  { id: 'no-late', label: 'Avoided late-night eating', emoji: '🌙' }
]

export const QUOTES = [
  'Small steps every day lead to big changes. — তুমি পারবে!',
  'Discipline is choosing what you want most over what you want now.',
  'Sustainable healthy eating beats any crash diet.',
  'A healthier you is built one meal, one walk, one habit at a time.',
  'The body achieves what the mind believes.',
  'Health is wealth — invest daily.',
  'Drink water like it’s your job. Your body will thank you.',
  'Don’t count the days, make the days count.'
]

export const TIPS = [
  'Start your day with a glass of warm lemon water.',
  'Swap white rice for red/brown rice 3 times a week.',
  'Keep an extra plate of salad on the table during meals.',
  'A 15-minute walk after dinner improves digestion and blood sugar.',
  'Eat slowly — your brain needs ~20 mins to register fullness.',
  'Replace evening snacks with chola, mudi or fruit instead of fried items.',
  'Sleep 7+ hours — poor sleep increases hunger hormones.',
  'Cook with measured oil (use a teaspoon, not free pouring).'
]

export const CHALLENGES = [
  { id: 'c1', title: 'No Sugar Week', detail: 'Skip added sugar in tea, drinks & desserts for 7 days.', days: 7 },
  { id: 'c2', title: '10k Steps Streak', detail: 'Walk at least 10,000 steps every day this week.', days: 7 },
  { id: 'c3', title: 'Veggie Plate', detail: 'Half your plate must be vegetables at lunch & dinner.', days: 5 },
  { id: 'c4', title: '3L Water Daily', detail: 'Hit 3 litres of water for 7 consecutive days.', days: 7 }
]

export const BADGES = [
  { id: 'b1', title: 'First Step', desc: 'Logged your first day', icon: '🌱', condition: (s) => s.daysLogged >= 1 },
  { id: 'b2', title: '7-Day Warrior', desc: '7-day streak achieved', icon: '🔥', condition: (s) => s.streak >= 7 },
  { id: 'b3', title: 'Hydration Hero', desc: 'Logged 3L water on 5 days', icon: '💧', condition: (s) => s.hydrationDays >= 5 },
  { id: 'b4', title: 'Walker', desc: '8k steps on 10 days', icon: '👟', condition: (s) => s.walkDays >= 10 },
  { id: 'b5', title: '-1kg Down', desc: 'Lost first kilogram', icon: '⚖️', condition: (s) => s.totalLoss >= 1 },
  { id: 'b6', title: 'Consistency King', desc: '30-day streak', icon: '👑', condition: (s) => s.streak >= 30 }
]

export const MOODS = [
  { id: 'great', label: 'Great', emoji: '😄', color: '#10b981' },
  { id: 'good', label: 'Good', emoji: '🙂', color: '#22c55e' },
  { id: 'okay', label: 'Okay', emoji: '😐', color: '#eab308' },
  { id: 'low', label: 'Low', emoji: '😕', color: '#f97316' },
  { id: 'bad', label: 'Bad', emoji: '😣', color: '#ef4444' }
]
