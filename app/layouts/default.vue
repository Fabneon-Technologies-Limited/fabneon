<template>
  <div class="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col">
    <PublicNavbar />
    <main class="flex-1 pt-[72px]">
      <slot />
    </main>
    <PublicFooter />
    <PublicQuickReachDock />
    <UiToastContainer />
  </div>
</template>
