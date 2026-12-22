<template>
  <div class="gpa-stats-row">
    
    <div class="stat-card gpa-card">
      <div class="gpa-ring-wrap">
        <svg class="gpa-ring" viewBox="0 0 80 80">
          <defs>
            <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#3b82f6" />
              <stop offset="100%" stop-color="#38bdf8" />
            </linearGradient>
          </defs>
          <circle class="ring-bg" cx="40" cy="40" r="32" />
          <circle
            class="ring-fill"
            cx="40" cy="40" r="32"
            :stroke-dasharray="`${ringProgress} 201`"
            stroke-linecap="round"
          />
        </svg>
        <div class="gpa-center">
          <span class="gpa-num">{{ displayed.gpa }}</span>
          <span class="gpa-label">GPA</span>
        </div>
      </div>
      <div class="stat-card-info">
        <div class="stat-title">GPA</div>
        <div class="gpa-desc" :class="gpaColorClass">{{ gpaText }}</div>
        <div class="stat-sub">{{ courses.length }} graded courses</div>
      </div>
    </div>

    
    <div class="stat-card">
      <div class="credits-icon"></div>
      <div class="stat-card-info">
        <div class="stat-title">Total Credits</div>
        <div class="stat-big">{{ displayed.credits }}</div>
        <div class="stat-sub">Credits</div>
      </div>
    </div>

    
    <div class="stat-card grade-breakdown-card">
      <div class="stat-title mb-2">Grade Distribution</div>
      <div class="grade-bars">
        <div v-for="g in gradeGroups" :key="g.label" class="grade-bar-row">
          <span class="g-label">{{ g.label }}</span>
          <div class="g-track">
            <div class="g-fill" :class="g.cls" :style="{ width: g.pct + '%' }"></div>
          </div>
          <span class="g-count">{{ g.count }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch, onMounted } from 'vue'

const props = defineProps({
  courses: { type: Array, default: () => [] }
})

const gradePoints = { A: 4, 'B+': 3.5, B: 3, 'C+': 2.5, C: 2, 'D+': 1.5, D: 1, F: 0 }

const gpa = computed(() => {
  const valid = props.courses.filter(c => gradePoints[c.grade] !== undefined)
  if (!valid.length) return 0
  const num = valid.reduce((s, c) => s + gradePoints[c.grade] * c.credits, 0)
  const den = valid.reduce((s, c) => s + Number(c.credits), 0)
  return den ? +(num / den).toFixed(2) : 0
})

const totalCredits = computed(() => props.courses.reduce((s, c) => s + Number(c.credits), 0))

const ringProgress = computed(() => Math.round((gpa.value / 4) * 201))

const gpaText = computed(() => {
  const g = gpa.value
  if (g >= 3.5) return 'Excellent'
  if (g >= 3.0) return 'Very Good'
  if (g >= 2.5) return 'Good'
  if (g >= 2.0) return 'Fair'
  if (g > 0)   return 'Needs Improvement'
  return '—'
})

const gpaColorClass = computed(() => {
  const g = gpa.value
  if (g >= 3.5) return 'text-success'
  if (g >= 2.5) return 'text-primary'
  if (g >= 2.0) return 'text-warning'
  return 'text-danger'
})


const gradeGroups = computed(() => {
  const groups = [
    { label: 'A / B+', keys: ['A', 'B+'], cls: 'fill-green' },
    { label: 'B / C+', keys: ['B', 'C+'],  cls: 'fill-blue'  },
    { label: 'C / D+', keys: ['C', 'D+'],  cls: 'fill-yellow' },
    { label: 'D / F',  keys: ['D', 'F'],   cls: 'fill-red'   },
  ]
  const total = props.courses.length || 1
  return groups.map(g => {
    const count = props.courses.filter(c => g.keys.includes(c.grade)).length
    return { ...g, count, pct: Math.round((count / total) * 100) }
  })
})


const displayed = ref({ gpa: '0.00', credits: 0 })

function animateTo(target, key, decimals = 0, duration = 800) {
  const start = parseFloat(displayed.value[key]) || 0
  const end = parseFloat(target)
  const steps = 40
  let step = 0
  const interval = setInterval(() => {
    step++
    const val = start + (end - start) * (step / steps)
    displayed.value[key] = decimals ? val.toFixed(decimals) : Math.round(val)
    if (step >= steps) { clearInterval(interval); displayed.value[key] = decimals ? end.toFixed(decimals) : end }
  }, duration / steps)
}

watch(() => [gpa.value, totalCredits.value], ([g, c]) => {
  animateTo(g, 'gpa', 2)
  animateTo(c, 'credits')
})

onMounted(() => {
  setTimeout(() => {
    animateTo(gpa.value, 'gpa', 2)
    animateTo(totalCredits.value, 'credits')
  }, 300)
})
</script>
