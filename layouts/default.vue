<template>
  <!-- <BrowserFrame> -->
    <div class="flex h-screen bg-gray-50">
      <Sidebar />
      <main class="flex-1 flex flex-col overflow-hidden">
        <slot />
      </main>
    </div>
  <!-- </BrowserFrame> -->
</template>

<script setup>
import Sidebar from '~/components/layout/Sidebar.vue'
// import BrowserFrame from '~/components/BrowserFrame.vue'
</script>