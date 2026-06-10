<template>
  <section id="menu" class="bg-paper-warm py-24 lg:py-32">
    <div class="wrap">
      <div class="mb-14">
        <h2 class="font-bold text-ink leading-tight" style="font-size: clamp(2rem, 4vw, 3rem)">
          Daftar Menu Lengkap
        </h2>
        <p class="text-ink-60 text-sm mt-3 font-light max-w-xs">
          Semua minuman tersedia panas maupun dingin kecuali yang tertera.
        </p>
      </div>
      <div class="flex flex-col lg:flex-row gap-10 lg:gap-16">
        <div class="lg:w-56 flex-shrink-0">
          <div class="flex flex-row flex-wrap lg:flex-col gap-2">
            <button v-for="cat in categories" :key="cat.id"
              class="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 text-left"
              :class="activeTab === cat.id
                  ? 'bg-ink text-paper'
                  : 'text-ink-60 hover:text-ink hover:bg-ink/5'
                " @click="activeTab = cat.id">
              <img :src="cat.emoji" :alt="current.emoji" class="w-8 h-8 rounded-xs object-cover bg-center"></img>
              <span class="text-[13px]" style="font-weight: 600;">{{ cat.label }}</span>
            </button>
          </div>
        </div>

        <div class="flex-1 min-w-0">
          <Transition name="tab" mode="out-in">
            <div :key="activeTab">
              <div class="flex items-center gap-3 mb-6 pb-4 border-b border-ink/8">
                <img :src="current.emoji" :alt="current.emoji" class="w-8 h-8 rounded-md object-cover bg-center"></img>
                <h3 class="font-semibold text-ink text-md ">{{ current.label }}</h3>
                <span class="ml-auto text-[#888888] text-xs font-light">{{ current.items.length }} item</span>
              </div>
              <ul class="divide-y divide-ink/6">
                <li v-for="item in current.items" :key="item.name" class="flex items-center justify-between py-4 group">
                  <div class="flex items-center gap-3">
                    <span class="w-1 h-1 rounded-full bg-amber opacity-60 group-hover:opacity-100 transition-opacity" />
                    <span class="text-sm text-ink font-medium group-hover:text-amber transition-colors duration-150">
                      {{ item.name }}
                    </span>
                  </div>
                  <span class="text-sm font-semibold text-ink tabular-nums ml-4 flex-shrink-0">
                    {{ item.price }}
                  </span>
                </li>
              </ul>

              <p class="mt-6 text-ink-30 text-xs font-light">
                * Harga dapat berubah sewaktu-waktu.
              </p>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Item { name: string; price: string; note?: string }
interface Category { id: string; label: string; emoji: string; items: Item[] }
const teh = "/images/unnamed.jpg"

const categories: Category[] = [
  {
    id: 'teh',
    label: 'Teh',
    emoji: teh,
    items: [
      { name: 'Teh / Es Teh', price: 'Rp 3.000' },
      { name: 'Teh / Es Teh Tawar', price: 'Rp 2.500' },
    ],
  },
  {
    id: 'kopi',
    label: 'Kopi',
    emoji: teh,
    items: [
      { name: 'Kopi Kapal Api', price: 'Rp 4.000' },
      { name: 'Kopi Lasem', price: 'Rp 4.000' },
      { name: 'White Coffee Panas', price: 'Rp 4.000' },
      { name: 'White Coffee Dingin', price: 'Rp 4.500' },
      { name: 'Good Day Freeze', price: 'Rp 6.000' },
      { name: 'Good Day Cappuccino', price: 'Rp 5.000' },
      { name: 'Good Day 3in1 Panas', price: 'Rp 4.000' },
      { name: 'Good Day 3in1 Es', price: 'Rp 4.500' },
      { name: 'Nescafe Ice Roast', price: 'Rp 4.500' },
    ],
  },
  {
    id: 'jahe',
    label: 'Jahe & Rempah',
    emoji: teh,
    items: [
      { name: 'Jahe Sereh Geprek', price: 'Rp 5.000' },
      { name: 'Susu Jahe', price: 'Rp 6.000' },
    ],
  },
  {
    id: 'susu',
    label: 'Cokelat & Susu',
    emoji: teh,
    items: [
      { name: 'Milo Hangat / Es', price: 'Rp 5.000' },
      { name: 'Hilo Hangat / Es', price: 'Rp 5.000' },
      { name: 'Chocolatos Hangat / Es', price: 'Rp 5.000' },
      { name: 'Beng-Beng Drink Hangat / Es', price: 'Rp 5.000' },
      { name: 'Susu Bendera', price: 'Rp 4.500' },
      { name: 'ABC Susu Panas', price: 'Rp 4.500' },
      { name: 'ABC Susu Es', price: 'Rp 5.000' },
      { name: 'ABC Klepon', price: 'Rp 5.000' },
      { name: 'Tora Moka Panas', price: 'Rp 4.500' },
      { name: 'Tora Moka Es', price: 'Rp 5.000' },
    ],
  },
  {
    id: 'dingin',
    label: 'Minuman Dingin',
    emoji: teh,
    items: [
      { name: 'Pop Ice', price: 'Rp 4.000' },
      { name: 'Segar Dingin', price: 'Rp 4.000' },
      { name: 'Nutrisari', price: 'Rp 4.000' },
    ],
  },
  {
    id: 'energi',
    label: 'Minuman Energi',
    emoji: teh,
    items: [
      { name: 'Extra Joss', price: 'Rp 5.000' },
      { name: 'Extra Joss Susu', price: 'Rp 7.000' },
      { name: 'Extra Bima', price: 'Rp 5.000' },
    ],
  },
]

const activeTab = ref('teh')
const current = computed(() => categories.find((c) => c.id === activeTab.value)!)
</script>

<style scoped>
.tab-enter-active,
.tab-leave-active {
  transition: all 0.18s ease;
}

.tab-enter-from {
  opacity: 0;
  transform: translateX(8px);
}

.tab-leave-to {
  opacity: 0;
  transform: translateX(-8px);
}
</style>
