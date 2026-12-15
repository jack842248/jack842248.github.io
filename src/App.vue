<template>
  <header class="relative">
    <BlogNavbar></BlogNavbar>
    <BlogCarousel v-if="route.meta.showCarousel"></BlogCarousel>
    <button
      v-if="route.meta.showSidebar"
      @click="toggleSidebar()"
      type="button"
      :aria-expanded="sidebarOpen"
      :aria-label="sidebarOpen ? '收合分類側欄' : '展開分類側欄'"
      class="lg:hidden absolute bottom-0 left-0 z-2 bg-emerald-700 text-neutral-100 py-1 px-2">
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
  <main :class="route.meta.showSidebar ? 'sticky top-0 min-h-dvh' : 'relative'">
    <BlogSidebar
      v-if="route.meta.showSidebar"
      @show-results="sidebarOpen = false"
      :class="{ show: sidebarOpen }" />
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

const mediaQuery = window.matchMedia('(min-width: 1024px)')

const handleResize = (e) => {
  if (e.matches) {
    sidebarOpen.value = false
  }
}

onMounted(() => {
  mediaQuery.addEventListener('change', handleResize)
})

onBeforeUnmount(() => {
  mediaQuery.removeEventListener('change', handleResize)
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