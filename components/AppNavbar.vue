<template>
  <nav class="fixed inset-x-0 top-0 z-50 transition-all duration-300" :class="navBg">
    <div class="wrap h-[76px] flex items-center justify-between">
       <div class="flex gap-2">
        <img src="/images/logodua.png" class="w-10 h-10 object-cover bg-center">
        <button class="font-bold text-lg tracking-tight transition-colors duration-300 leading-none text-left"
          :class="logoColor" @click="go('home')">
          Soemringah
          <span class="block text-[10px] font-normal text-amber tracking-[0.15em] uppercase mt-0.5">
            Angkringan
          </span>
        </button>
       </div>

      <ul class="hidden md:flex items-center gap-8">
        <li v-for="l in links" :key="l.id">
          <button class="text-sm font-medium transition-colors duration-200 relative group"
            :class="activeSection === l.id ? activeLinkColor : [textColor, 'hover:text-amber']" @click="go(l.id)">
            {{ l.label }}
            <span class="absolute -bottom-0.5 left-0 h-px bg-amber transition-all duration-300"
              :class="activeSection === l.id ? 'w-full' : 'w-0 group-hover:w-full'" />
          </button>
        </li>
      </ul>

      <div class="hidden md:block">
        <button
          class="text-sm font-semibold px-5 py-2.5 rounded-full border transition-all duration-200 active:scale-95"
          :class="scrolled || !isDark
              ? 'border-ink text-ink hover:bg-ink hover:text-paper'
              : 'border-paper/50 text-paper hover:bg-paper hover:text-ink'
            " @click="go('contact')">
          Kunjungi Kami
        </button>
      </div>

      <button
        class="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-[5px] transition-colors duration-300"
        :class="textColor" @click="mobileOpen = !mobileOpen" aria-label="Menu">
        <span class="block w-5 h-px bg-current transition-all duration-300"
          :class="mobileOpen ? 'rotate-45 translate-y-[6px]' : ''" />
        <span class="block w-5 h-px bg-current transition-all duration-300" :class="mobileOpen ? 'opacity-0' : ''" />
        <span class="block w-5 h-px bg-current transition-all duration-300"
          :class="mobileOpen ? '-rotate-45 -translate-y-[6px]' : ''" />
      </button>
    </div>

    <Transition name="drawer">
      <div v-if="mobileOpen" class="md:hidden bg-paper border-t border-ink/5">
        <div class="wrap py-6 flex flex-col gap-1">
          <button v-for="l in links" :key="l.id"
            class="text-left py-3 text-sm font-medium border-b border-ink/5 last:border-0 transition-colors duration-200"
            :class="activeSection === l.id ? 'text-amber' : 'text-ink hover:text-amber'" @click="go(l.id)">
            {{ l.label }}
          </button>
          <button class="mt-4 btn-dark w-full justify-center" @click="go('contact')">
            Kunjungi Kami
          </button>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup lang="ts">
const props = defineProps<{ activeSection: string }>()

const scrollY = ref(0)
const mobileOpen = ref(false)
const sectionIsDark: Record<string, boolean> = {
  home: true,      
  menu: false,     
  tentang: true,   
  contact: false,  
}

const isDark = computed(() => {
  const base = sectionIsDark[props.activeSection] ?? false
  return base
})
const scrolled = computed(() => scrollY.value > 60)
const navBg = computed(() => {
  if (scrolled.value) return 'bg-paper/95 backdrop-blur-sm shadow-[0_1px_0_rgba(0,0,0,0.08)]'
  return 'bg-transparent'
})
const textColor = computed(() => {
  if (scrolled.value) return 'text-ink'
  return isDark.value ? 'text-paper' : 'text-ink'
})
const logoColor = computed(() => {
  if (scrolled.value) return 'text-ink'
  return isDark.value ? 'text-paper' : 'text-ink'
})
const activeLinkColor = computed(() => 'text-amber')

onMounted(() => {
  window.addEventListener('scroll', () => { scrollY.value = window.scrollY }, { passive: true })
})

const links = [
  { id: 'home', label: 'Beranda' },
  { id: 'menu', label: 'Menu' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'contact', label: 'Kontak' },
]

function go(id: string) {
  mobileOpen.value = false
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<style scoped>
.drawer-enter-active,
.drawer-leave-active {
  transition: all 0.25s ease;
}

.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
