<template>
    <aside ref="sidebar" class="flex px-3 py-5 mb-3 not-[.show,.docked]:p-0 not-[.show,.docked]:mb-0">
        <div class="w-1 h-4 rounded bg-emerald-700 shrink-0 m-1 mr-2"></div>
        <div class="grow">
            <div class="text-neutral-900 font-medium mb-5">Categories</div>
            <nav>
                <ul class="flex flex-col gap-1 min-w-0">
                    <li
                        v-for="(tag, index) in tagsData"
                        :key="tag.name"
                        class="mb-1">
                        <RouterLink
                            :to="{
                                name: 'list',
                                params: { id: 1 },
                                query: activeTag === tag.name ? {} : { tag: tag.name }
                            }"
                            class="group flex justify-between w-full text-neutral-800 hover:text-emerald-700 py-1"
                            :class="{ 'font-semibold text-emerald-700': activeTag === tag.name }"
                            :aria-controls="`category-${index}`"
                            :aria-expanded="activeTag === tag.name"
                            @click="$emit('showResults')">
                            <span class="group-hover:pl-2 transition-all">{{ tag.name }}</span>
                            <span class="group-hover:bg-emerald-700 group-hover:text-white flex justify-center items-center text-sm text-neutral-500 bg-neutral-100 rounded px-2 transition-all">{{ tag.count }}</span>
                        </RouterLink>
                        <Transition
                            enter-active-class="transition-[grid-template-rows,opacity] duration-300 ease-out"
                            enter-from-class="grid-rows-[0fr] opacity-0"
                            enter-to-class="grid-rows-[1fr] opacity-100"
                            leave-active-class="transition-[grid-template-rows,opacity] duration-200 ease-in"
                            leave-from-class="grid-rows-[1fr] opacity-100"
                            leave-to-class="grid-rows-[0fr] opacity-0">
                            <div v-show="activeTag === tag.name" :id="`category-${index}`" class="grid overflow-hidden">
                                <div class="min-h-0 text-sm text-neutral-500">
                                    <ul class="flex flex-col gap-1">
                                        <li
                                            v-for="post in tag.posts"
                                            :key="post"
                                            class="border-b border-b-neutral-300">
                                            <Router-link
                                                :to="{
                                                    name: 'post',
                                                    query: { tag: tag.name },
                                                    params: {
                                                        id: post
                                                    }
                                                }"
                                                class="block py-2"
                                                :class="route.name === 'post' && route.params.id === post?'text-emerald-700':'hover:text-emerald-700'">{{ post.replaceAll('／', '/') }}
                                            </Router-link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </Transition>
                    </li>
                </ul>
            </nav>
        </div>
    </aside>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router';
import { getBlogPosts } from '@/blogPosts'

const sidebar = ref(null)
const sidebarObserver = new ResizeObserver(([entry]) => {
    const height = entry.borderBoxSize[0].blockSize
    entry.target.style.setProperty('--sidebar-height', `${height}px`)
})

onMounted(() => sidebarObserver.observe(sidebar.value, { box: 'border-box' }))
onBeforeUnmount(() => sidebarObserver.disconnect())

defineEmits(['showResults'])
const { tagsData } = getBlogPosts()
const route = useRoute()
const activeTag = computed(() => route.query.tag)
</script>
