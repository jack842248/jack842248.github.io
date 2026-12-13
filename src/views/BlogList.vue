<template>
    <div class="grow border-l border-l-neutral-200">
        <div v-if="activeTag" class="flex items-center justify-between border-b border-neutral-200 px-3 py-4">
            <h2 class="font-medium">{{ activeTag }}（{{ postListData.length }} 篇）</h2>
            <RouterLink to="/list/1" class="text-sm text-emerald-700">全部文章</RouterLink>
        </div>
        <ul>
            <li v-for="post in postsList" :key="post.id">
                <article class="flex p-3 py-5 border-b border-b-neutral-200">
                    <div
                        class="mr-3 w-50 aspect-video overflow-hidden shrink-0 rounded-lg"
                    >
                        <img
                            v-if="post.cover"
                            :src="`/images/${post.cover}`"
                            alt=""
                        />
                    </div>
                    <div
                        class="w-1 h-4 rounded bg-emerald-700 shrink-0 m-1 mr-2"
                    ></div>
                    <div class="text-left">
                        <Router-link
                            :to="{
                                name: 'post',
                                query: activeTag ? { tag: activeTag, page: currentRouteId } : {},
                                params: {
                                    id: post.id,
                                },
                            }"
                            class="group"
                        >
                            <h4 class="article-title">{{ post.title }}</h4>
                            <p
                                class="flex items-center text-sm text-neutral-600"
                            >
                                {{ post.date }}
                            </p>
                            <p class="article-content">{{ post.content }}</p>
                        </Router-link>
                        <Router-link
                            v-for="tag in post.tags"
                            :key="tag"
                            :to="{
                                name: 'tags',
                                params: {
                                    tag: tag,
                                },
                            }"
                            class="article-tag"
                        >
                            #{{ tag }}
                        </Router-link>
                    </div>
                </article>
            </li>
        </ul>
        <nav v-if="totalPage > 1">
            <ul
                class="flex justify-center flex-wrap gap-1 py-5 text-neutral-500"
            >
                <li>
                    <Router-link
                        v-if="currentRouteId > 1"
                        :to="{
                            name: 'list',
                            query: route.query,
                            params: {
                                id: currentRouteId - 1,
                            },
                        }"
                        class="flex justify-center items-center w-8 aspect-square hover:text-emerald-700"
                    >
                        <ChevronLeftIcon class="w-5"></ChevronLeftIcon>
                    </Router-link>
                </li>
                <li v-for="page in pagesList" :key="page">
                    <Router-link
                        :to="{
                            name: 'list',
                            query: route.query,
                            params: {
                                id: page,
                            },
                        }"
                        active-class="text-emerald-700"
                        class="flex justify-center items-center w-8 aspect-square"
                    >
                        {{ page }}
                    </Router-link>
                </li>
                <li>
                    <Router-link
                        v-if="currentRouteId < totalPage"
                        :to="{
                            name: 'list',
                            query: route.query,
                            params: {
                                id: currentRouteId + 1,
                            },
                        }"
                        class="flex justify-center items-center w-8 aspect-square hover:text-emerald-700"
                    >
                        <ChevronRightIcon class="w-5"></ChevronRightIcon>
                    </Router-link>
                </li>
            </ul>
        </nav>
    </div>
</template>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import { getBlogPosts } from "@/blogPosts";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/vue/20/solid";

//取得當前route的id參數
const { postData } = getBlogPosts()
const route = useRoute();
const currentRouteId = computed(() => {
    return Number(route.params.id);
});

//一頁文章顯示數量
const pageSize = 5;
//文章列表
const activeTag = computed(() => route.query.tag);
const postListData = computed(() => activeTag.value
    ? postData.filter(post => post.tags.includes(activeTag.value))
    : postData
);
const postsList = computed(() => {
    const startNum = (currentRouteId.value - 1) * pageSize;
    const endNum = currentRouteId.value * pageSize;
    return postListData.value.slice(startNum, endNum);
});

//頁碼總數量
const totalPage = computed(() => Math.ceil(postListData.value.length / pageSize));
//頁碼顯示範圍
const pagesList = computed(() => {
    return getNearbyRange(currentRouteId.value, 1, totalPage.value);
});
//計算頁碼顯示範圍
function getNearbyRange(current, min, max, size = 6) {
    const half = Math.floor(size / 2);

    let start = Math.max(current - half, min);
    let end = Math.min(current + half, max);

    // 保證範圍長度 = size（如果不足，往前或往後補）
    const rangeLength = end - start + 1;
    if (rangeLength < size) {
        if (start === min) {
            end = Math.min(start + size - 1, max);
        } else if (end === max) {
            start = Math.max(end - size + 1, min);
        }
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

</script>
