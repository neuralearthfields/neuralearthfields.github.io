// Neural Earth Fields leaderboard over time – replay of the night of submissions.
// Port of talks/20261207_NEF_Hackathon/components/LeaderboardRace.vue (meo-lab/talks) for this Jekyll site:
// same scales and logic, page layout and dark theme instead of the slide layout.
// Needs the Vue 3 global build (assets/js/vendor) and assets/data/leaderboard.json
// (public leaderboard of huggingface.co/spaces/taylor-geospatial/neural-earth-fields-competition).
(function () {
  const root = document.getElementById('leaderboard-race')
  if (!root || !window.Vue) return
  const { createApp, ref, computed, onBeforeUnmount } = window.Vue

  fetch(root.dataset.src)
    .then(r => r.json())
    .then(board => createApp({ setup: () => setup(board), template: TEMPLATE }).mount(root))
    .catch(() => { root.textContent = 'The leaderboard could not be loaded.' })

  function setup(board) {
    // HF Competitions stores submission times in UTC; the hackathon ran in Bonn (CET = UTC+1).
    const TZ_OFFSET_MIN = 60
    const toMs = s => Date.parse(s.replace(' ', 'T') + 'Z')
    const pts = board.points.map((p, i) => ({ ...p, i, t: toMs(p.submitted) })).sort((a, b) => a.t - b.t)
    const teams = [...new Set(pts.map(p => p.team))].sort()
    // Okabe–Ito: distinguishable with colour-vision deficiencies
    const PALETTE = ['#56B4E9', '#E69F00', '#009E73', '#CC79A7', '#F0E442', '#D55E00', '#a0a0a0']
    const color = team => PALETTE[teams.indexOf(team) % PALETTE.length]
    // the data uses T1–T6; show them as Team 1–Team 6
    const label = team => team.replace(/^T(\d+)$/, 'Team $1')

    const STEP = 60000
    const t0 = Math.floor(pts[0].t / STEP) * STEP - STEP
    const t1 = Math.ceil(pts[pts.length - 1].t / STEP) * STEP + STEP
    const now = ref(t1)
    const NEW_WINDOW = 25 * 60000 // submissions younger than this pulse
    const visible = computed(() => pts.filter(p => p.t <= now.value))

    // ---- plot geometry (SVG user units) ----
    const W = 440, H = 300
    const M = { l: 58, r: 14, t: 12, b: 44 }
    const PW = W - M.l - M.r, PH = H - M.t - M.b
    const ZERO_BAND = 26 // strip below the log axis for exact fits (E = 0)

    const PX = [Math.log10(0.1), Math.log10(10000)]
    const sx = p => M.l + (Math.log10(Math.max(p, 0.1)) - PX[0]) / (PX[1] - PX[0]) * PW
    const xTicks = [0.1, 1, 10, 100, 1000, 10000].map(v => ({ v, x: sx(v), label: v < 1 ? '0.1' : v >= 1000 ? `${v / 1000}k` : String(v) }))

    const sup = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('')
    // left plot: E on log10 from 1 to 10^7, E = 0 drawn in the band below
    const EY = [0, 7]
    const PHE = PH - ZERO_BAND
    const syE = e => e <= 0 ? M.t + PH - ZERO_BAND / 2 : M.t + PHE - (Math.log10(e) - EY[0]) / (EY[1] - EY[0]) * PHE
    const eTicks = [1, 10, 100, 1e3, 1e4, 1e5, 1e6, 1e7].map(v => ({ v, y: syE(v), label: v >= 1e3 ? `10${sup(Math.log10(v))}` : String(v) }))
    // right plot: accuracy 0–100 %
    const syA = a => M.t + PH - a * PH
    const aTicks = [0, 0.2, 0.4, 0.6, 0.8, 1].map(v => ({ v, y: syA(v), label: `${Math.round(v * 100)}%` }))

    // ---- best so far ----
    const bestEff = computed(() => visible.value.reduce((b, p) => (!b || p.efficiency < b.efficiency) ? p : b, null))
    const bestInt = computed(() => visible.value.reduce((b, p) => (!b || p.interpolator > b.interpolator) ? p : b, null))
    const teamBest = computed(() => {
      const eff = new Map(), int = new Map()
      for (const p of visible.value) {
        if (!eff.has(p.team) || p.efficiency < eff.get(p.team).efficiency) eff.set(p.team, p)
        if (!int.has(p.team) || p.interpolator > int.get(p.team).interpolator) int.set(p.team, p)
      }
      return { eff: new Set([...eff.values()].map(p => p.i)), int: new Set([...int.values()].map(p => p.i)) }
    })

    // curves of equal Overfitter score S = P + E^2 through the current best (and 10x, 100x)
    const isoCurves = computed(() => {
      const b = bestEff.value
      if (!b) return []
      return [1, 10, 100].map(k => {
        const S = b.efficiency * k
        const d = []
        const lo = PX[0], hi = Math.min(PX[1], Math.log10(S))
        for (let j = 0; j <= 80; j++) {
          const P = 10 ** (lo + (hi - lo) * j / 80)
          const E = Math.sqrt(Math.max(S - P, 0))
          if (E < 1) continue
          d.push(`${d.length ? 'L' : 'M'}${sx(P).toFixed(1)},${syE(E).toFixed(1)}`)
        }
        return { k, d: d.join(' ') }
      }).filter(c => c.d)
    })

    const fmtNum = v => v >= 1e6 ? `${(v / 1e6).toFixed(2)}M` : v >= 1e4 ? `${(v / 1e3).toFixed(0)}k` : v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v.toFixed(2)
    const fmtS = v => v >= 1e6 ? v.toExponential(1).replace('e+', '·10^') : fmtNum(v)
    const local = ms => new Date(ms + TZ_OFFSET_MIN * 60000)
    const fmtTime = ms => { const d = local(ms); return `${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getUTCDay()]} ${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')}` }

    // hour ticks along the slider
    const hourTicks = (() => {
      const out = []
      const first = Math.ceil((t0 + TZ_OFFSET_MIN * 60000) / 3600000) * 3600000 - TZ_OFFSET_MIN * 60000
      for (let t = first; t <= t1; t += 3600000) {
        const h = local(t).getUTCHours()
        out.push({ f: (t - t0) / (t1 - t0), label: h % 3 === 0 ? `${String(h).padStart(2, '0')}:00` : '' })
      }
      return out
    })()
    const subTicks = pts.map(p => ({ f: (p.t - t0) / (t1 - t0), c: color(p.team) }))

    // ---- playback ----
    const playing = ref(false)
    const PLAY_SECONDS = 24
    let raf = 0, last = 0
    function frame(ts) {
      if (!playing.value) return
      if (last) now.value = Math.min(t1, now.value + (ts - last) / 1000 * (t1 - t0) / PLAY_SECONDS)
      last = ts
      if (now.value >= t1) { playing.value = false; return }
      raf = requestAnimationFrame(frame)
    }
    function toggle() {
      if (playing.value) { playing.value = false; cancelAnimationFrame(raf); return }
      if (now.value >= t1) now.value = t0
      playing.value = true; last = 0; raf = requestAnimationFrame(frame)
    }
    function onInput(e) { playing.value = false; cancelAnimationFrame(raf); now.value = +e.target.value }
    onBeforeUnmount(() => cancelAnimationFrame(raf))

    const hover = ref(null)
    const age = p => now.value - p.t

    return { pts, teams, color, label, now, t0, t1, STEP, visible, W, H, M, PW, PH, PHE, ZERO_BAND, sx, syE, syA, xTicks, eTicks, aTicks,
      bestEff, bestInt, teamBest, isoCurves, fmtNum, fmtS, fmtTime, hourTicks, subTicks, playing, toggle, onInput, hover, age, NEW_WINDOW,
      playIcon: PLAY_ICON, pauseIcon: PAUSE_ICON }
  }

  const PLAY_ICON = '<svg viewBox="0 0 32 32" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M8 4v24l20-12z"/></svg>'
  const PAUSE_ICON = '<svg viewBox="0 0 32 32" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M7 4h6v24H7zm12 0h6v24h-6z"/></svg>'

  const TEMPLATE = `
  <div class="lbr">
    <div class="lbr-plots">
      <div class="lbr-panel">
        <div class="lbr-head">
          <span class="lbr-award">Most Efficient Overfitter</span>
          <span v-if="bestEff" class="lbr-leader"><i :style="{ background: color(bestEff.team) }"></i>{{ label(bestEff.team) }} · S = {{ fmtS(bestEff.efficiency) }}</span>
        </div>
        <svg :viewBox="'0 0 ' + W + ' ' + H" class="lbr-svg" role="img" aria-label="Most Efficient Overfitter: errors against model size for every submission so far">
          <rect :x="M.l" :y="M.t" :width="PW" :height="PHE" class="lbr-bg" />
          <rect :x="M.l" :y="M.t + PHE + 4" :width="PW" :height="ZERO_BAND - 4" class="lbr-zero" />
          <text :x="M.l + PW - 6" :y="M.t + PH - 7" text-anchor="end" class="lbr-zero-label">exact fit: E = 0</text>
          <g class="lbr-grid">
            <line v-for="tk in xTicks" :key="'x' + tk.v" :x1="tk.x" :x2="tk.x" :y1="M.t" :y2="M.t + PH" />
            <line v-for="tk in eTicks" :key="'y' + tk.v" :x1="M.l" :x2="M.l + PW" :y1="tk.y" :y2="tk.y" />
          </g>
          <text v-for="tk in xTicks" :key="'xl' + tk.v" :x="tk.x" :y="M.t + PH + 15" text-anchor="middle" class="lbr-tick">{{ tk.label }}</text>
          <text v-for="tk in eTicks" :key="'yl' + tk.v" :x="M.l - 6" :y="tk.y + 3.5" text-anchor="end" class="lbr-tick">{{ tk.label }}</text>
          <text :x="M.l + PW / 2" :y="H - 6" text-anchor="middle" class="lbr-axis">size P (MB)</text>
          <text :transform="'translate(13 ' + (M.t + PHE / 2) + ') rotate(-90)'" text-anchor="middle" class="lbr-axis">errors E on the 5 km grid</text>
          <path v-for="c in isoCurves" :key="c.k" :d="c.d" class="lbr-iso" :class="{ main: c.k === 1 }" />
          <g v-for="p in visible" :key="p.i" :transform="'translate(' + sx(p.size_mb) + ' ' + syE(p.errors) + ')'" @mouseenter="hover = { p }" @mouseleave="hover = null">
            <circle v-if="age(p) < NEW_WINDOW" :r="5 + 10 * (1 - age(p) / NEW_WINDOW)" class="lbr-pulse" :style="{ stroke: color(p.team), opacity: 1 - age(p) / NEW_WINDOW }" />
            <circle :r="teamBest.eff.has(p.i) ? 5.5 : 3.6" :fill="color(p.team)" :class="['lbr-dot', { best: teamBest.eff.has(p.i), lead: bestEff && bestEff.i === p.i }]" />
          </g>
          <text v-if="bestEff" :x="sx(bestEff.size_mb) + 9" :y="syE(bestEff.errors) - 7" class="lbr-lead-label">{{ label(bestEff.team) }}</text>
        </svg>
      </div>

      <div class="lbr-panel">
        <div class="lbr-head">
          <span class="lbr-award">Overparameterized Interpolator</span>
          <span v-if="bestInt" class="lbr-leader"><i :style="{ background: color(bestInt.team) }"></i>{{ label(bestInt.team) }} · {{ (bestInt.interpolator * 100).toFixed(1) }}%</span>
        </div>
        <svg :viewBox="'0 0 ' + W + ' ' + H" class="lbr-svg" role="img" aria-label="Overparameterized Interpolator: held-out accuracy against model size for every submission so far">
          <rect :x="M.l" :y="M.t" :width="PW" :height="PH" class="lbr-bg" />
          <g class="lbr-grid">
            <line v-for="tk in xTicks" :key="'x' + tk.v" :x1="tk.x" :x2="tk.x" :y1="M.t" :y2="M.t + PH" />
            <line v-for="tk in aTicks" :key="'y' + tk.v" :x1="M.l" :x2="M.l + PW" :y1="tk.y" :y2="tk.y" />
          </g>
          <text v-for="tk in xTicks" :key="'xl' + tk.v" :x="tk.x" :y="M.t + PH + 15" text-anchor="middle" class="lbr-tick">{{ tk.label }}</text>
          <text v-for="tk in aTicks" :key="'yl' + tk.v" :x="M.l - 6" :y="tk.y + 3.5" text-anchor="end" class="lbr-tick">{{ tk.label }}</text>
          <text :x="M.l + PW / 2" :y="H - 6" text-anchor="middle" class="lbr-axis">size P (MB)</text>
          <text :transform="'translate(13 ' + (M.t + PH / 2) + ') rotate(-90)'" text-anchor="middle" class="lbr-axis">accuracy on held-out points</text>
          <line v-if="bestInt" :x1="M.l" :x2="M.l + PW" :y1="syA(bestInt.interpolator)" :y2="syA(bestInt.interpolator)" class="lbr-iso main" />
          <g v-for="p in visible" :key="p.i" :transform="'translate(' + sx(p.size_mb) + ' ' + syA(p.interpolator) + ')'" @mouseenter="hover = { p }" @mouseleave="hover = null">
            <circle v-if="age(p) < NEW_WINDOW" :r="5 + 10 * (1 - age(p) / NEW_WINDOW)" class="lbr-pulse" :style="{ stroke: color(p.team), opacity: 1 - age(p) / NEW_WINDOW }" />
            <circle :r="teamBest.int.has(p.i) ? 5.5 : 3.6" :fill="color(p.team)" :class="['lbr-dot', { best: teamBest.int.has(p.i), lead: bestInt && bestInt.i === p.i }]" />
          </g>
          <text v-if="bestInt" :x="sx(bestInt.size_mb) + 9" :y="syA(bestInt.interpolator) - 7" class="lbr-lead-label">{{ label(bestInt.team) }}</text>
        </svg>
      </div>
    </div>

    <div class="lbr-legend">
      <span v-for="t in teams" :key="t"><i :style="{ background: color(t) }"></i>{{ label(t) }}</span>
      <span class="lbr-legend-note">large dots: each team's best · dotted: equal score S = P + E² (best, 10×, 100×)</span>
    </div>

    <div class="lbr-time">
      <button class="lbr-play" type="button" :aria-label="playing ? 'Pause' : 'Play the night'" @click="toggle" v-html="playing ? pauseIcon : playIcon"></button>
      <div class="lbr-slider">
        <div class="lbr-track">
          <div class="lbr-fill" :style="{ width: ((now - t0) / (t1 - t0) * 100) + '%' }"></div>
          <i v-for="(s, k) in subTicks" :key="k" class="lbr-subtick" :style="{ left: (s.f * 100) + '%', background: s.c }"></i>
          <i v-for="h in hourTicks" :key="'h' + h.f" class="lbr-hour" :style="{ left: (h.f * 100) + '%' }"><b v-if="h.label">{{ h.label }}</b></i>
        </div>
        <input type="range" :min="t0" :max="t1" :step="STEP" :value="now" aria-label="Submission time" @input="onInput" />
      </div>
      <div class="lbr-clock"><strong>{{ fmtTime(now) }}</strong><span>{{ visible.length }} / {{ pts.length }} submissions</span></div>
    </div>

    <div v-if="hover" class="lbr-tip">
      <strong :style="{ color: color(hover.p.team) }">{{ label(hover.p.team) }}</strong> · {{ hover.p.name }}<br>
      P = {{ fmtNum(hover.p.size_mb) }} MB · E = {{ fmtNum(hover.p.errors) }}<br>
      S = {{ fmtS(hover.p.efficiency) }} · accuracy {{ (hover.p.interpolator * 100).toFixed(1) }}%<br>
      <span>submitted {{ fmtTime(hover.p.t) }}</span>
    </div>
  </div>`
})()
