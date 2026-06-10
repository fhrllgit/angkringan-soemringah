<template>
  <section id="home" class="relative min-h-screen bg-ink overflow-hidden flex items-center">
    <div class="absolute inset-0">
      <img :src="heroImg" alt="Angkringan Soemringah"
        class="absolute right-0 top-0 w-full md:w-[58%] h-full object-cover object-center" />
      <div class="absolute inset-0 bg-ink/70 md:bg-transparent" />
      <div class="hidden md:block absolute inset-0 bg-gradient-to-r from-ink via-ink/92 to-transparent"
        style="background: linear-gradient(to right, #111 0%, #111 42%, rgba(17,17,17,0.85) 58%, transparent 100%)" />
    </div>

    <div class="relative z-10 wrap w-full pt-32 pb-24 md:py-0">
      <div class="max-w-lg">
        <div class="transition-all duration-500 delay-100"
          :class="show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'">
          <span class="eyebrow flex items-center gap-3 mb-7">
            <span class="w-6 h-px bg-amber inline-block" />
            Angkringan Khas Kudus
          </span>
        </div>
        <div class="transition-all duration-500 delay-200"
          :class="show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'">
          <h1 class="font-bold text-paper leading-[1.08] mb-6" style="font-size: clamp(2.6rem, 6vw, 4.2rem)">
            Tempat Santai<br />
            yang Bikin<br />
            <em class="not-italic text-amber">Soemringah</em>
          </h1>
        </div>

        <div class="transition-all duration-500 delay-300"
          :class="show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'">
          <p class="text-paper/60 text-[15px] leading-relaxed font-light mb-10 max-w-sm">
            Wedang hangat, gorengan renyah, dan obrolan tanpa batas.<br />
            Buka setiap hari mulai pukul 16.00 WIB.
          </p>
        </div>

        <div class="transition-all duration-500 delay-[400ms] flex flex-wrap gap-3"
          :class="show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'">
          <button class="btn-amber" @click="scrollTo('menu')">
            Lihat Menu
          </button>
          <button class="btn border border-paper/30 text-paper hover:bg-paper hover:text-ink"
            @click="scrollTo('tentang')">
            Tentang Kami
          </button>
        </div>

        <div class="mt-16 pt-8 border-t border-paper/10 flex gap-10 transition-all duration-500 delay-500"
          :class="show ? 'opacity-100' : 'opacity-0'">
          <div
            v-for="s in [{ v: '30+', l: 'Varian Menu' }, { v: '500+', l: 'Pelanggan' }, { v: '5★', l: 'Google Maps' }]"
            :key="s.l">
            <p class="text-paper font-bold text-xl">{{ s.v }}</p>
            <p class="text-paper/40 text-xs mt-0.5 font-light">{{ s.l }}</p>
          </div>
        </div>
      </div>
    </div>
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 opacity-40">
      <span class="text-paper text-[10px] uppercase tracking-widest font-light">Scroll</span>
      <svg class="w-3.5 h-3.5 text-paper animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  </section>
</template>


<script setup lang="ts">
const heroImg = '/images/unnamed.jpg'
const show = ref(false)
onMounted(() => { setTimeout(() => { show.value = true }, 80) })
function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
</script>
