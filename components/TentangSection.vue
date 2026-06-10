<template>
  <section id="tentang" class="bg-ink py-24 lg:py-32 overflow-hidden">
    <div class="wrap">
      <div class="mb-16">
        <span class="eyebrow block mb-3">Tentang Kami</span>
        <h2 class="font-bold text-paper leading-tight" style="font-size: clamp(2rem, 4vw, 3rem)">
          Bukan Sekadar<br />
          <em class="not-italic text-amber">Angkringan</em>
        </h2>
      </div>

      <div class="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
        <div class="lg:w-5/12">
          <div class="space-y-5 text-paper/60 text-[15px] leading-[1.8] font-light">
            <p>
              Soemringah lahir dari keinginan sederhana - menciptakan sudut kecil di Kota Kudus
              yang terasa seperti rumah. Tempat di mana obrolan bisa mengalir bebas,
              waktu terasa lebih pelan, dan segelas minuman hangat jadi alasan yang cukup
              untuk duduk lebih lama.
            </p>
            <p>
              Kami percaya angkringan bukan hanya soal makanan. Ini soal ritme hidup yang
              lebih santai, koneksi yang lebih tulus, dan momen-momen kecil yang justru
              paling dikenang.
            </p>
          </div>

          <div class="mt-10 border-t border-paper/10 pt-8">
            <p class="eyebrow mb-4 block">Jam Operasional</p>
            <div class="mt-10 grid grid-cols-3 gap-4">
              <div v-for="v in values" :key="v.n"
                class="group border border-paper/10 rounded-xl p-4 text-center hover:border-amber/40 hover:bg-paper/5 transition-all duration-300">
                <div
                  class="w-12 h-12 mx-auto mb-3 rounded-xl bg-paper/5 border border-paper/10 flex items-center justify-center group-hover:border-amber/30 group-hover:bg-amber/10 transition-all duration-300">
                  <component :is="v.icon" class="w-5 h-5 text-amber" />
                </div>

                <span class="text-paper/70 text-xs font-medium tracking-wide">
                  {{ v.n }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="lg:w-7/12 grid grid-cols-2 gap-3">
          <div class="col-span-2 aspect-[16/8] overflow-hidden rounded-2xl">
            <img :src="imgs.a" alt="Suasana Soemringah"
              class="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500" loading="lazy" />
          </div>
          <div class="aspect-[4/3] overflow-hidden rounded-2xl">
            <img :src="imgs.b" alt="Menu Soemringah"
              class="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500" loading="lazy" />
          </div>
          <div class="aspect-[4/3] overflow-hidden rounded-2xl">
            <img :src="imgs.c" alt="Pelanggan Soemringah"
              class="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500" loading="lazy" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  Coffee,
  Sparkles,
  Users
} from 'lucide-vue-next'

const values = [
  {
    n: 'Hangat',
    icon: Coffee,
  },
  {
    n: 'Nyaman',
    icon: Sparkles,
  },
  {
    n: 'Kebersamaan',
    icon: Users,
  },
]

const imgs = {
  a: '/images/unnamed.jpg',
  b: '/images/profiletwo.jpg',
  c: '/images/profilethree.jpg',
}
</script>