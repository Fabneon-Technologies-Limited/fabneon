<script setup lang="ts">
const { toasts, remove } = useToast()
</script>

<template>
  <Teleport to="body">
    <div class="fixed bottom-5 left-5 z-[99999] flex flex-col gap-2.5 max-w-sm pointer-events-none">
      <div
        v-for="t in toasts"
        :key="t.id"
        class="pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-xl shadow-2xl border text-xs sm:text-sm font-medium backdrop-blur-xl transition-all"
        :class="{
          'bg-emerald-950/90 border-emerald-500/40 text-emerald-100': t.type === 'success',
          'bg-red-950/90 border-red-500/40 text-red-100': t.type === 'error',
          'bg-[#16181D]/95 border-[#00A3C4]/40 text-white': t.type === 'info'
        }"
      >
        <span>{{ t.message }}</span>
        <button @click="remove(t.id)" class="opacity-70 hover:opacity-100 cursor-pointer">&times;</button>
      </div>
    </div>
  </Teleport>
</template>
