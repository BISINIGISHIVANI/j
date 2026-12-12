import './style.css'
import { config, shots, nextBirthday } from './data.ts'

const bg = (item: { gradient: string; image?: string }) =>
  item.image ? `background-image:url('${item.image}')` : `background:${item.gradient}`

// 5-point star polygon points
const starPoints = (cx: number, cy: number, R: number, r: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const rad = i % 2 ? r : R
    return `${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`
  }).join(' ')

const STAR = { cx: 540, cy: 383, R: 34, r: 14 } // small star beside the bottom of the J
const starPts = starPoints(STAR.cx, STAR.cy, STAR.R, STAR.r)
const starIcon = `<svg class="star-ico" viewBox="0 0 24 24"><polygon points="${starPoints(12, 12.8, 11.5, 4.8)}"/></svg>`

const app = document.querySelector<HTMLDivElement>('#app')!

// Add collage-1.jpg through collage-9.jpg to src/assets. PNG, WebP and AVIF also work.
const collagePhotos = import.meta.glob<string>('./assets/collage-*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
  query: '?url',
})
const collageTiles = Array.from({ length: 9 }, (_, index) => {
  const number = index + 1
  const photo = Object.entries(collagePhotos).find(([path]) =>
    path.startsWith(`./assets/collage-${number}.`),
  )?.[1]

  return `<div class="collage-tile">${photo ? `<img src="${photo}" alt="">` : `<span>${number}</span>`}</div>`
}).join('')

app.innerHTML = `
  <div class="sparkles" aria-hidden="true"></div>

  <header class="nav">
    <a class="brand" href="#top">${config.initial}${starIcon}</a>
    <nav>
      <a href="#moments">Moments</a>
      <a href="#wish">Wish</a>
    </nav>
  </header>

  <section class="collage-cover" id="top" aria-label="Jashu’s 23rd birthday collage">
    <div class="collage-sticky">
      <div class="collage-art" aria-hidden="true">
        <div class="collage-panels">${collageTiles}</div>
        <div class="collage-title">
          <span class="collage-age">XXIII</span>
          <span class="collage-name">${config.name}</span>
        </div>
      </div>
    </div>
  </section>

  <section class="hero">
    <div class="hero-sticky">
      <div class="layers">
        ${shots
          .map(
            (s, i) => `<div class="layer card-ph ${i === 0 ? 'on' : ''}" style="${bg(s)}">
              <span class="ph-label">PHOTO ${i + 1}</span></div>`,
          )
          .join('')}
        <div class="hero-photo card-ph" style="${bg(config.heroImage)}">
          <span class="ph-label">MAIN PHOTO · HIS SMILE</span>
        </div>
      </div>

      <svg class="mask-svg" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice">
        <defs>
          <mask id="cut">
            <rect x="-20000" y="-20000" width="41000" height="41000" fill="white" />
            <text x="470" y="290" class="mask-j" fill="black">${config.initial}</text>
            <polygon points="${starPts}" fill="black" />
          </mask>
          <radialGradient id="shade" gradientUnits="userSpaceOnUse" cx="500" cy="300" r="700">
            <stop offset="0" stop-color="#22121f" />
            <stop offset="1" stop-color="#0d070c" />
          </radialGradient>
        </defs>
        <rect x="-20000" y="-20000" width="41000" height="41000" fill="url(#shade)" mask="url(#cut)" />
        <text x="470" y="290" class="mask-j outline">${config.initial}</text>
        <polygon points="${starPts}" class="outline star-line" />
      </svg>

      <p class="intro">For ${config.name}</p>

      <div class="hero-final">
        <p class="eyebrow">${config.dateLabel}</p>
        <h1>${config.headline},<br/><em>${config.name}</em></h1>
        <p class="hero-sub">${config.tagline}</p>
      </div>

      <div class="scroll-hint">Scroll</div>
    </div>
  </section>

  <section class="expand">
    <div class="expand-sticky">
      <div class="expand-img card-ph" style="${bg(config.meetImage)}">
        <span class="ph-label">PHOTO</span>
      </div>
      <div class="expand-text">
        <p class="eyebrow">${config.meetEyebrow}</p>
        <h2>${config.meetTitle}</h2>
        <p>${config.meetText}</p>
      </div>
    </div>
  </section>

  <section class="carousel-section" id="moments">
    <div class="section-head reveal">
      <p class="eyebrow">Moments</p>
      <h2>A few favourites</h2>
    </div>
    <div class="carousel" tabindex="0" aria-roledescription="carousel">
      ${shots
        .map(
          (s, i) => `
        <article class="slide card-ph" data-i="${i}" style="${bg(s)}">
          <span class="ph-label">PHOTO ${i + 1}</span>
          <div class="slide-info">
            <h3>${s.title}</h3>
            <p>${s.text}</p>
          </div>
        </article>`,
        )
        .join('')}
      <button class="arrow prev" aria-label="Previous">&#8592;</button>
      <button class="arrow next" aria-label="Next">&#8594;</button>
    </div>
    <div class="dots">
      ${shots.map((_, i) => `<button data-i="${i}" aria-label="Go to photo ${i + 1}"></button>`).join('')}
    </div>
  </section>

  <section class="wish" id="wish">
    <div class="wish-inner reveal">
      <p class="eyebrow">Counting down to ${config.dateLabel}</p>
      <div class="countdown">
        <div><b data-u="d">0</b><span>Days</span></div>
        <div><b data-u="h">0</b><span>Hours</span></div>
        <div><b data-u="m">0</b><span>Mins</span></div>
        <div><b data-u="s">0</b><span>Secs</span></div>
      </div>
      <p class="today-msg">It's your day! 🎂</p>
      <div class="candle-game">
        <p id="candle-instructions">Can you put out the candle? Give it a tap.</p>
        <button class="candle" type="button" aria-label="Try to put out the candle" aria-describedby="candle-instructions">
          <span class="candle-flame" aria-hidden="true"></span>
          <span class="candle-wick" aria-hidden="true"></span>
          <span class="candle-wax" aria-hidden="true"></span>
        </button>
        <p class="candle-result" role="status"></p>
        <div class="secret-ribbon" hidden>
          <p><strong>Secret message</strong> · Jashu, meeting you was one of those little surprises that made my days brighter. I hope 23 brings you plenty of reasons to smile, starting with this stubborn candle. Happy birthday! ♡</p>
        </div>
      </div>
    </div>
  </section>

  <footer class="footer">
    <span class="brand">${config.initial}${starIcon}</span>
    <span>Made for ${config.name} ✨</span>
  </footer>

  <canvas class="confetti"></canvas>
`

const clamp = (v: number) => Math.min(Math.max(v, 0), 1)

/* ---------- Soft twinkling sparkles ---------- */
document.querySelector<HTMLElement>('.sparkles')!.innerHTML = Array.from({ length: 22 }, () => {
  const s = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;font-size:${0.5 + Math.random() * 0.9}rem;animation-delay:-${Math.random() * 4}s;animation-duration:${3 + Math.random() * 3}s`
  return `<span style="${s}">✦</span>`
}).join('')

/* ---------- Hero: zoom into the J★, photos change inside, then his photo ---------- */
const hero = document.querySelector<HTMLElement>('.hero')!
const cover = document.querySelector<HTMLElement>('.collage-cover')!
const coverViewport = document.querySelector<HTMLElement>('.collage-sticky')!
const svg = document.querySelector<SVGSVGElement>('.mask-svg')!
const intro = document.querySelector<HTMLElement>('.intro')!
const final = document.querySelector<HTMLElement>('.hero-final')!
const hint = document.querySelector<HTMLElement>('.scroll-hint')!
const nav = document.querySelector<HTMLElement>('.nav')!
const layers = [...document.querySelectorAll<HTMLElement>('.layer')]
const heroPhoto = document.querySelector<HTMLElement>('.hero-photo')!

let layerIdx = 0
setInterval(() => {
  layers[layerIdx].classList.remove('on')
  layerIdx = (layerIdx + 1) % layers.length
  layers[layerIdx].classList.add('on')
}, 2600)

function setOrigin() {
  svg.style.transform = 'none'
  const ctm = svg.getScreenCTM()
  const box = svg.getBoundingClientRect()
  if (ctm) {
    const x = ctm.a * STAR.cx + ctm.e - box.left
    const y = ctm.d * STAR.cy + ctm.f - box.top
    svg.style.transformOrigin = `${x}px ${y}px`
  }
  onScroll()
}

function onScroll() {
  const fadeDistance = cover.offsetHeight - coverViewport.offsetHeight
  const fade = clamp(-cover.getBoundingClientRect().top / Math.max(fadeDistance, 1))
  cover.style.setProperty('--panels-opacity', String(1 - clamp(fade / 0.86)))
  cover.style.setProperty('--title-opacity', String(1 - clamp((fade - 0.18) / 0.82)))

  const max = hero.offsetHeight - innerHeight
  const p = clamp(-hero.getBoundingClientRect().top / max)
  const zoom = clamp(p / 0.55)
  svg.style.transform = `scale(${1 + Math.pow(zoom, 3) * 130})`
  svg.style.opacity = String(1 - clamp((p - 0.42) / 0.13))
  intro.style.opacity = String(1 - clamp(p / 0.12))
  hint.style.opacity = String(1 - clamp(p / 0.08))
  heroPhoto.style.opacity = String(clamp((p - 0.38) / 0.17))
  heroPhoto.style.transform = `scale(${1.3 - clamp((p - 0.38) / 0.62) * 0.3})`
  const f = clamp((p - 0.55) / 0.2)
  final.style.opacity = String(f)
  final.style.transform = `translateY(${(1 - f) * 30}px)`
  nav.classList.toggle('solid', p === 1)
}

/* ---------- Photo that grows to full screen ---------- */
const expand = document.querySelector<HTMLElement>('.expand')!
const expandImg = document.querySelector<HTMLElement>('.expand-img')!
const expandText = document.querySelector<HTMLElement>('.expand-text')!
function onExpand() {
  const r = expand.getBoundingClientRect()
  const q = clamp(-r.top / (expand.offsetHeight - innerHeight))
  const e = 1 - Math.pow(1 - clamp(q / 0.6), 3)
  expandImg.style.clipPath = `inset(${22 * (1 - e)}% ${30 * (1 - e)}% round ${28 * (1 - e)}px)`
  expandImg.style.transform = `scale(${1.25 - e * 0.25})`
  const t = clamp((q - 0.5) / 0.25)
  expandText.style.opacity = String(t)
  expandText.style.transform = `translateY(${(1 - t) * 40}px)`
}

addEventListener('scroll', () => requestAnimationFrame(() => (onScroll(), onExpand())), { passive: true })
addEventListener('resize', () => (setOrigin(), onExpand()))
setOrigin()
onExpand()
document.fonts.ready.then(setOrigin)

/* ---------- Carousel: centre photo big, neighbours smaller ---------- */
const carousel = document.querySelector<HTMLElement>('.carousel')!
const cards = [...document.querySelectorAll<HTMLElement>('.slide')]
const dots = [...document.querySelectorAll<HTMLButtonElement>('.dots button')]
let active = 0

function layout() {
  const n = cards.length
  const w = cards[0].offsetWidth
  cards.forEach((card, i) => {
    let d = i - active
    if (d > n / 2) d -= n
    if (d < -n / 2) d += n
    const a = Math.abs(d)
    const scale = a === 0 ? 1 : a === 1 ? 0.62 : 0.42
    let x = 0
    if (a >= 1) x = w * 0.5 + w * 0.31 + 24
    if (a >= 2) x += w * 0.31 + w * 0.21 + 24
    card.style.transform = `translate(-50%,-50%) translateX(${Math.sign(d) * x}px) scale(${scale})`
    card.style.opacity = a >= 2 ? '0.45' : a === 1 ? '0.8' : '1'
    card.style.zIndex = String(10 - a)
    card.classList.toggle('active', a === 0)
  })
  dots.forEach((dot, i) => dot.classList.toggle('on', i === active))
}

const go = (i: number) => {
  active = (i + cards.length) % cards.length
  layout()
}

let dragged = false
document.querySelector('.carousel .prev')!.addEventListener('click', () => go(active - 1))
document.querySelector('.carousel .next')!.addEventListener('click', () => go(active + 1))
dots.forEach((dot) => dot.addEventListener('click', () => go(Number(dot.dataset.i))))
cards.forEach((card) => card.addEventListener('click', () => !dragged && go(Number(card.dataset.i))))
carousel.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') go(active - 1)
  if (e.key === 'ArrowRight') go(active + 1)
})

let startX = 0
let dragging = false
carousel.addEventListener('pointerdown', (e) => {
  if ((e.target as HTMLElement).closest('.arrow')) return
  dragging = true
  dragged = false
  startX = e.clientX
})
addEventListener('pointerup', (e) => {
  if (!dragging) return
  dragging = false
  const dx = e.clientX - startX
  if (Math.abs(dx) > 50) {
    dragged = true
    go(active + (dx < 0 ? 1 : -1))
    setTimeout(() => (dragged = false), 0)
  }
})

let timer = setInterval(() => go(active + 1), 4500)
carousel.addEventListener('mouseenter', () => clearInterval(timer))
carousel.addEventListener('mouseleave', () => (timer = setInterval(() => go(active + 1), 4500)))
addEventListener('resize', layout)
layout()

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((en) => {
      if (!en.isIntersecting) return
      en.target.classList.add('in')
      io.unobserve(en.target)
    }),
  { threshold: 0.2 },
)
document.querySelectorAll('.reveal').forEach((el) => io.observe(el))

/* ---------- Countdown ---------- */
const units = Object.fromEntries(
  [...document.querySelectorAll<HTMLElement>('.countdown b')].map((b) => [b.dataset.u!, b]),
)
const wishInner = document.querySelector<HTMLElement>('.wish-inner')!
function tickCountdown() {
  const now = new Date()
  const isToday = now.getMonth() === nextBirthday.getMonth() && now.getDate() === nextBirthday.getDate()
  wishInner.classList.toggle('is-today', isToday)
  const diff = Math.max(nextBirthday.getTime() - now.getTime(), 0)
  const pad = (n: number) => String(n).padStart(2, '0')
  units.d.textContent = String(Math.floor(diff / 864e5))
  units.h.textContent = pad(Math.floor(diff / 36e5) % 24)
  units.m.textContent = pad(Math.floor(diff / 6e4) % 60)
  units.s.textContent = pad(Math.floor(diff / 1e3) % 60)
}
tickCountdown()
setInterval(tickCountdown, 1000)

/* ---------- Confetti ---------- */
const canvas = document.querySelector<HTMLCanvasElement>('.confetti')!
const ctx = canvas.getContext('2d')!
const colors = ['#ff7aa2', '#ffd27a', '#9a7bff', '#7ad7ff', '#ffffff', '#ffb38a']
type P = { x: number; y: number; vx: number; vy: number; rot: number; vr: number; s: number; c: string; round: boolean }
let parts: P[] = []
let running = false

function burst() {
  canvas.width = innerWidth * devicePixelRatio
  canvas.height = innerHeight * devicePixelRatio
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0)
  for (let i = 0; i < 160; i++) {
    const a = Math.random() * Math.PI * 2
    const sp = 5 + Math.random() * 11
    parts.push({
      x: innerWidth / 2, y: innerHeight * 0.6,
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 8,
      rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3,
      s: 5 + Math.random() * 7, c: colors[i % colors.length], round: i % 3 === 0,
    })
  }
  if (!running) tick()
}

function tick() {
  running = true
  ctx.clearRect(0, 0, innerWidth, innerHeight)
  parts.forEach((p) => {
    p.vy += 0.3
    p.vx *= 0.99
    p.x += p.vx
    p.y += p.vy
    p.rot += p.vr
    ctx.save()
    ctx.translate(p.x, p.y)
    ctx.rotate(p.rot)
    ctx.fillStyle = p.c
    if (p.round) {
      ctx.beginPath()
      ctx.arc(0, 0, p.s / 2, 0, Math.PI * 2)
      ctx.fill()
    } else ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2)
    ctx.restore()
  })
  parts = parts.filter((p) => p.y < innerHeight + 50)
  if (parts.length) requestAnimationFrame(tick)
  else {
    running = false
    ctx.clearRect(0, 0, innerWidth, innerHeight)
  }
}

const candle = document.querySelector<HTMLButtonElement>('.candle')!
const candleResult = document.querySelector<HTMLElement>('.candle-result')!
const secretRibbon = document.querySelector<HTMLElement>('.secret-ribbon')!
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
const secretAttempt = 23
let candleAttempts = 0

candle.addEventListener('click', () => {
  if (candle.classList.contains('flicker')) return

  candleAttempts += 1
  if (candleAttempts === secretAttempt) {
    secretRibbon.hidden = false
    candleResult.textContent = `The candle is still glowing! ${secretRibbon.textContent?.trim() ?? ''}`
    candleResult.classList.add('candle-announcement')
  } else if (candleAttempts < secretAttempt) {
    candleResult.textContent = `${candleAttempts} / ${secretAttempt} · ${candleAttempts === 1 ? 'The flame bounced back.' : 'Still glowing.'}`
  }

  if (reducedMotion.matches) return
  candle.classList.add('flicker')
})

candle.addEventListener('animationend', (event) => {
  if (event.animationName !== 'candle-flicker') return
  candle.classList.remove('flicker')
  if (candleAttempts === secretAttempt && !reducedMotion.matches) burst()
})

reducedMotion.addEventListener('change', () => candle.classList.remove('flicker'))
