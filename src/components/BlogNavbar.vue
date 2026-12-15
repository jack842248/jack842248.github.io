<template>
    <div class="fixed left-0 right-0 z-3 pointer-events-none">
        <div class="@container flex justify-end">
            <button
                type="button"
                aria-label="切換導覽選單"
                class="group floating-button navbar-toggler relative"
                :class="{ scrolled: isScrolled, active: uiStore.menuShow, 'invisible opacity-0': showBackToTop }"
                @click="uiStore.toggleMenu()"
                ref="toggleButtonRef">
                <span class="navbar-toggler-line"></span>
                <span class="navbar-toggler-line group-hover:w-5"></span>
                <span class="navbar-toggler-line group-hover:w-6"></span>
            </button>
            <button
                type="button"
                aria-label="回到頂部"
                class="floating-button fixed right-0 bg-emerald-700 text-white"
                :class="[
                    route.name === 'post' ? 'bottom-[calc(3.5rem+env(safe-area-inset-bottom))]' : 'bottom-[env(safe-area-inset-bottom)]',
                    { 'invisible opacity-0': !showBackToTop }
                ]"
                @click="scrollToTop">
                <ArrowUpIcon class="size-6" />
            </button>
            <TransitionRoot
                :show="uiStore.menuShow"
                enter="transition-transform duration-500"
                enterFrom="translate-x-full"
                enterTo="translate-x-0"
                leave="transition-transform duration-500"
                leaveFrom="translate-x-0"
                leaveTo="translate-x-full"
                class="pointer-events-auto fixed top-0 bottom-0 right-0 w-full md:w-64 transition-all">
                <nav class="h-full bg-neutral-800/95 py-30 flex items-center flex-col" ref="menuRef">
                    <div class="lg:hidden flex flex-col items-center border-b pb-4 mb-4">
                        <div class="relative block w-20 h-20 rounded-full overflow-hidden border-3 border-white mb-3">
                            <img class="scale-800 -translate-y-8" src="/images/img-headshot.jpg" alt="黃俊傑的個人大頭照">
                        </div>
                        <h3 class="text-white text-xl text-shadow-lg text-nowrap">
                            黃俊傑
                            <span class="text-white text-xs text-shadow-lg text-nowrap">Jack Huang</span>
                        </h3>
                    </div>
                    <ul class="border-b pb-4 mb-4">
                        <li>
                            <router-link
                                to="/"
                                class="block text-neutral-200 group hover:text-emerald-700 py-4 px-4">
                                部落格 / <span class="text-neutral-300 text-xs group-hover:text-emerald-700">Articles</span>
                            </router-link>
                        </li>
                        <li>
                            <router-link
                                to="/project"
                                class="block text-neutral-200 group hover:text-emerald-700 py-4 px-4">
                                作品集 / <span class="text-neutral-300 text-xs group-hover:text-emerald-700">Portfolio</span>
                            </router-link>
                        </li>
                        <li>
                            <router-link
                                to="/about"
                                class="block text-neutral-200 group hover:text-emerald-700 py-4 px-4">
                                關於我 / <span class="text-neutral-300 text-xs group-hover:text-emerald-700">About</span>
                            </router-link>
                        </li>
                    </ul>
                    <ul class="lg:hidden mt-auto w-40 flex justify-between">
                        <li class="mt-1">
                            <a
                                class="group relative overflow-hidden block text-sm text-center w-7 hover:bg-emerald-700 rounded-full z-10"
                                href="https://line.me/ti/p/yTrfJgiVIC"
                                target="_blank">
                                <img class="invert" src="/images/icon-line.svg" alt="黃俊傑的個人Line頁面">
                            </a>
                        </li>
                        <li class="mt-1">
                            <a
                                class="group relative overflow-hidden block text-sm text-center w-7 hover:bg-emerald-700 rounded-full z-10"
                                href="https://github.com/jack842248?tab=repositories"
                                target="_blank">
                                <img class="invert" src="/images/icon-github.svg" alt="黃俊傑的個人Github頁面">
                            </a>
                        </li>
                        <li class="mt-1">
                            <a
                                class="group relative overflow-hidden block text-sm text-center w-7 hover:bg-emerald-700 rounded-full z-10"
                                href="https://codepen.io/jack842248/pens/popular"
                                target="_blank">
                                <img class="invert" src="/images/icon-codepen.svg" alt="黃俊傑的個人Codepen頁面">
                            </a>
                        </li>
                        <li class="mt-1">
                            <a
                                class="group relative overflow-hidden block text-sm text-center w-7 hover:bg-emerald-700 rounded-full z-10"
                                href="https://www.instagram.com/jack842248/"
                                target="_blank">
                                <img class="invert" src="/images/icon-instagram.svg" alt="黃俊傑的個人Instagram頁面">
                            </a>
                        </li>
                    </ul>
                </nav>
            </TransitionRoot>
        </div>
    </div>
</template>

<script setup>
import { ArrowUpIcon } from '@heroicons/vue/24/outline'
import { computed, ref, watch, onMounted, onUnmounted } from 'vue'
import { TransitionRoot } from '@headlessui/vue';
import { useUIStore } from '@/stores/menu';
import { useRoute } from 'vue-router';

const uiStore = useUIStore();
const route = useRoute();

//監聽滾動事件以改變選單按鈕的樣式
const isScrolled = ref(false);
const hideToggle = ref(false)
const showBackToTop = computed(() => hideToggle.value && !uiStore.menuShow)
const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

const updateToggle = () => {
    isScrolled.value = window.scrollY > 100
    const button = toggleButtonRef.value
    const header = button?.closest('header')
    hideToggle.value = !!route.meta.showCarousel && !!header &&
        header.getBoundingClientRect().bottom < button.getBoundingClientRect().bottom
}

//觀察路由如果變換就關閉menu
watch(() => route.fullPath, () => {
    uiStore.closeMenu()
    updateToggle()
}, { flush: 'post' })

//點擊選單以外的區域就關閉選單
const menuRef = ref(null)
const toggleButtonRef = ref(null)
const onClickOutside = (event) => {
    if (!uiStore.menuShow) return
    if (menuRef.value && menuRef.value.contains(event.target)) return
    if (toggleButtonRef.value && toggleButtonRef.value.contains(event.target)) return
    uiStore.closeMenu()
}
onMounted(() => {
    updateToggle()
    window.addEventListener('resize', updateToggle)
    document.addEventListener('click', onClickOutside);
    window.addEventListener('scroll', updateToggle, { passive: true });

})
onUnmounted(() => {
    window.removeEventListener('resize', updateToggle)
    document.removeEventListener('click', onClickOutside);
    window.removeEventListener('scroll', updateToggle);
})
</script>
