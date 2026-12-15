<template>
  <header class="relative">
    <BlogNavbar></BlogNavbar>
    <BlogCarousel v-if="route.meta.showCarousel"></BlogCarousel>
    <button
      v-if="route.meta.showSidebar && !sidebarDocked"
      @click="toggleSidebar()"
      type="button"
      :aria-expanded="sidebarOpen"
      :aria-label="sidebarOpen ? '收合分類側欄' : '展開分類側欄'"
      class="absolute bottom-0 left-0 z-2 bg-emerald-700 text-neutral-100 py-1 px-2">
      <ChevronDoubleRightIcon
        v-if="!sidebarOpen"
        class="size-6">
      </ChevronDoubleRightIcon>
      <ChevronDoubleLeftIcon
        v-else
        class="size-6">
      </ChevronDoubleLeftIcon>
    </button>
  </header>
  <main
    :style="{ '--sidebar-width': sidebarDocked ? '15rem' : '0px' }"
    :class="route.meta.showSidebar ? 'sticky top-0 min-h-dvh' : 'relative'">
    <BlogSidebar
      v-if="route.meta.showSidebar"
      @show-results="sidebarOpen = false"
      :class="{ show: sidebarOpen, docked: sidebarDocked }" />
    <router-view
      :class="sidebarOpen?'hidden':''"
      v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component
          :is="Component"
          :key="route.name === 'list' ? 'list' : route.fullPath" />
      </transition>
    </router-view>
  </main>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue';
import { ChevronDoubleRightIcon ,ChevronDoubleLeftIcon } from '@heroicons/vue/20/solid'
import { useRoute } from 'vue-router';
import BlogNavbar from '@/components/BlogNavbar.vue';
import BlogSidebar from '@/components/BlogSidebar.vue';
import BlogCarousel from '@/components/BlogCarousel.vue';

const route = useRoute();

const sidebarOpen = ref(false);

const toggleSidebar = ()=> {
  sidebarOpen.value = !sidebarOpen.value;
}



watch(
  () => route.fullPath,
  () => {
    if (route.name !== 'list') sidebarOpen.value = false
  }
)

// 中間區間保留上一次的側欄狀態，首次載入預設收合。
const narrow = window.matchMedia('(width < 48rem)')
const wide = window.matchMedia('(width > 64rem)')
const sidebarDocked = ref(wide.matches)

function updateSidebar() {
  if (!narrow.matches && !wide.matches) return
  sidebarDocked.value = wide.matches
  sidebarOpen.value = false
}

onMounted(() => {
  narrow.addEventListener('change', updateSidebar)
  wide.addEventListener('change', updateSidebar)
})

onBeforeUnmount(() => {
  narrow.removeEventListener('change', updateSidebar)
  wide.removeEventListener('change', updateSidebar)
})
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>