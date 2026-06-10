<script setup lang="ts">
useHead({
  title: 'Angkringan Soemringah — Tempat Nongkrong Nyaman di Kudus',
  meta: [
    { name: 'description', content: 'Angkringan Soemringah menyajikan minuman hangat dan menu angkringan autentik. Buka setiap hari di Kudus, Jawa Tengah.' },
    { property: 'og:title', content: 'Angkringan Soemringah' },
    { property: 'og:url', content: 'https://angkringan-soemringah.com/' },
  ],
  link: [{ rel: 'canonical', href: 'https://angkringan-soemringah.com/' }],
})

const { activeSection, observe } = useActiveSection()
onMounted(() => {
  const cleanup = observe()
  onUnmounted(() => cleanup?.())
})
</script>

<template>
  <div>
    <AppNavbar :active-section="activeSection" />
    <main>
      <HeroSection />
      <MenuSection />
      <TentangSection />
      <ContactSection />
    </main>
    <AppFooter />
  </div>
</template>
