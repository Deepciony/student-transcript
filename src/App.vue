<template>
  <div class="app-shell">
    
    <div class="nebula nebula-1"></div>
    <div class="nebula nebula-2"></div>
    <div class="nebula nebula-3"></div>

    
    <div class="stars" aria-hidden="true">
      <span v-for="n in 120" :key="n" class="star" :style="starStyle(n)"></span>
    </div>

    
    <div class="shooting-wrap" aria-hidden="true">
      <span v-for="n in 6" :key="n" class="shooting-star" :style="shootStyle(n)"></span>
    </div>

    
    <nav class="app-nav">
      <div class="nav-inner">
        <div class="nav-logo">
          <span class="nav-orbit">
            <span class="nav-planet"></span>
            <span class="nav-ring"></span>
          </span>
          <span class="nav-title">Student Portal</span>
        </div>
        <span class="nav-sub">01418214 · Practicum in Software Development</span>
      </div>
    </nav>

    
    <main class="app-main">
      <HomeView />
    </main>
  </div>
</template>

<script setup>
import HomeView from './views/HomeView.vue'

function starStyle(n) {
  const x    = (n * 94  + 17) % 100
  const y    = (n * 67  +  3) % 100
  const size = 0.8 + (n % 5) * 0.5
  const delay = (n * 0.23) % 6
  const dur   = 2 + (n % 7) * 0.6
  return {
    left: x + '%', top: y + '%',
    width: size + 'px', height: size + 'px',
    animationDelay: delay + 's',
    animationDuration: dur + 's'
  }
}

function shootStyle(n) {
  const top   = 5 + (n * 19) % 40
  const delay = (n * 3.7) % 14
  const dur   = 0.6 + (n % 3) * 0.3
  return {
    top: top + '%',
    animationDelay: delay + 's',
    animationDuration: dur + 's'
  }
}
</script>
