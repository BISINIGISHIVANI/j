// All page content lives here.
// To use a real photo: put it in /public/images and set `image: '/images/your-file.jpg'`.

// ---- Birthday maths (updates by itself every year) ----
export const birthday = { year: 2003, month: 12, day: 25 }

const now = new Date()
const endOfThisYearsBirthday = new Date(now.getFullYear(), birthday.month - 1, birthday.day, 23, 59, 59)

/** The age he turns on this calendar year's birthday (23 in 2026). */
export const age = now.getFullYear() - birthday.year
/** Next birthday to count down to. */
export const nextBirthday =
  now > endOfThisYearsBirthday
    ? new Date(now.getFullYear() + 1, birthday.month - 1, birthday.day)
    : new Date(now.getFullYear(), birthday.month - 1, birthday.day)

const ordinal = (n: number) => {
  const s = ['th', 'st', 'nd', 'rd']
  const v = n % 100
  return n + (s[(v - 20) % 10] || s[v] || s[0])
}

type Pic = { gradient: string; image?: string }

export const config = {
  initial: 'J', // big J★ cut-out and the logo
  name: 'Jashu',
  dateLabel: '25 December',
  headline: `Happy ${ordinal(age)} Birthday`,
  tagline: 'Wishing you a year full of smiles.',

  // Main background photo (his smile). Fills the screen after the J★ zoom.
  heroImage: { gradient: 'linear-gradient(160deg,#3a1630 0%,#ff7aa2 55%,#ffd27a 100%)' } as Pic,

  // Photo that grows to full screen
  meetImage: { gradient: 'linear-gradient(135deg,#ffb3c7,#9a7bff)' } as Pic,
  meetEyebrow: 'A little note',
  meetTitle: 'Really happy I met you',
  meetText: 'Meeting you has been such a nice surprise. Thank you for the smiles and the easy conversations.',

  wish: "Happy birthday, Jashu! I hope this year brings you lots of happiness, good health and everything you're hoping for. Keep smiling, it suits you.",
}

export type Shot = { title: string; text: string } & Pic

// 5 photos: they change inside the J★ and fill the carousel.
export const shots: Shot[] = [
  { title: 'That Smile', text: 'The best thing about you.', gradient: 'linear-gradient(135deg,#ff7aa2,#9a7bff)' },
  { title: 'Good Times', text: 'Simple moments that stay with you.', gradient: 'linear-gradient(135deg,#ffd27a,#ff7aa2)' },
  { title: 'Laughs', text: 'Always ready with a joke.', gradient: 'linear-gradient(135deg,#7ad7ff,#9a7bff)' },
  { title: 'Memories', text: 'Here is to making many more.', gradient: 'linear-gradient(135deg,#ffb38a,#ff6b8b)' },
  { title: `Cheers to ${age}`, text: 'Your best year yet.', gradient: 'linear-gradient(135deg,#a0f0c8,#7ad7ff)' },
]
