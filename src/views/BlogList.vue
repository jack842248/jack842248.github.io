<template>
    <div class="grow border-l border-l-neutral-200">
        <div
            class="flex min-h-14 items-center justify-between gap-3 border-b border-neutral-200 px-3 py-2"
        >
            <h2 class="shrink-0 font-medium">
                {{ activeTag || (query ? "搜尋結果" : "全部") }}（{{
                    postListData.length
                }}
                篇）
            </h2>
            <RouterLink
                v-if="activeTag"
                to="/list/1"
                class="text-sm text-emerald-700"
                >全部文章</RouterLink
            >
            <form
                v-else
                role="search"
                class="relative w-60 min-w-0"
                @submit.prevent="search()"
            >
                <input
                    v-model="keyword"
                    type="search"
                    placeholder="搜尋標題或標籤"
                    aria-label="搜尋標題或標籤"
                    class="h-9 w-full rounded-lg border border-neutral-300 pl-3 pr-9 text-sm focus:outline-emerald-700"
                />
                <button
                    type="submit"
                    aria-label="搜尋"
                    class="absolute inset-y-0 right-0 px-2 text-emerald-700"
                >
                    <MagnifyingGlassIcon class="size-5" />
                </button>
            </form>
        </div>
        <p v-if="!postListData.length" class="px-3 py-5 text-neutral-500">
            找不到符合的文章
        </p>
        <ul v-else>
            <li v-for="post in postsList" :key="post.id">
                <article
                    class="relative flex p-3 py-5 border-b border-b-neutral-200"
                >
                    <div
                        class="mr-3 w-50 aspect-25/16 self-start overflow-hidden shrink-0 rounded-lg"
                    >
                        <img
                            v-if="post.cover"
                            class="w-full h-full object-cover"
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
                                query: { ...route.query, page: currentRouteId },
                                params: {
                                    id: post.id,
                                },
                            }"
                            class="group after:absolute after:inset-0"
                        >
                            <h4 class="article-title">{{ post.title }}</h4>
                            <p
                                class="flex items-center text-sm text-neutral-600"
                            >
                                {{ post.date }}
                            </p>
                            <p v-if="post.excerpt" class="article-content">
                                {{ post.excerpt }}
                            </p>
                        </Router-link>
                        <Router-link
                            v-for="tag in post.tags"
                            :key="tag"
                            :to="{
                                name: 'list',
                                params: { id: 1 },
                                query: { tag },
                            }"
                            class="article-tag relative"
                        >
                            #{{ tag }}
                        </Router-link>
                    </div>
                </article>
            </li>
        </ul>
        <nav v-if="totalPage > 1" aria-label="文章分頁">
            <ul class="flex justify-center gap-1 py-5 text-neutral-500">
                <li v-for="item in pagination" :key="item.label">
                    <span
                        v-if="item.ellipsis"
                        aria-hidden="true"
                        class="flex items-center justify-center w-5 h-8 text-neutral-400"
                        >…</span
                    >
                    <span
                        v-else-if="item.disabled"
                        :aria-label="item.label"
                        aria-disabled="true"
                        role="link"
                        class="flex items-center justify-center size-8 text-neutral-300"
                    >
                        <component :is="item.icon" class="size-5" />
                    </span>
                    <RouterLink
                        v-else
                        :to="{
                            name: 'list',
                            params: { id: item.page },
                            query: route.query,
                        }"
                        :aria-label="item.label"
                        active-class="text-emerald-700 font-semibold"
                        class="flex items-center justify-center size-8 hover:text-emerald-700"
                    >
                        <component
                            v-if="item.icon"
                            :is="item.icon"
                            class="size-5"
                        />
                        <template v-else>{{ item.page }}</template>
                    </RouterLink>
                </li>
            </ul>
        </nav>
    </div>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getPostExcerpt } from "@/postExcerpt";
import { getBlogPosts } from "@/blogPosts";
import {
    ChevronLeftIcon,
    ChevronRightIcon,
    MagnifyingGlassIcon,
} from "@heroicons/vue/20/solid";

//取得當前route的id參數
const { postData } = getBlogPosts();
const route = useRoute();
onMounted(() => route.meta.onListMounted?.());
const currentRouteId = computed(() => {
    return Number(route.params.id);
});

//一頁文章顯示數量
const pageSize = 5;
//文章列表
const activeTag = computed(() => route.query.tag);
const router = useRouter();
const keyword = computed({
    get: () => (typeof route.query.q === "string" ? route.query.q : ""),
    set: search,
});
const query = computed(() => keyword.value.trim());

function search(value = keyword.value) {
    router.replace({
        name: "list",
        params: { id: 1 },
        query: value ? { q: value } : {},
    });
}

const postListData = computed(() => {
    if (activeTag.value)
        return postData.filter((post) => post.tags.includes(activeTag.value));
    if (!query.value) return postData;

    const term = query.value.toLowerCase();
    return postData.filter(
        (post) =>
            post.title.toLowerCase().includes(term) ||
            post.tags.some((tag) => tag.toLowerCase().includes(term))
    );
});
const postsList = computed(() => {
    const startNum = (currentRouteId.value - 1) * pageSize;
    const endNum = currentRouteId.value * pageSize;
    return postListData.value.slice(startNum, endNum).map((post) => ({
        ...post,
        excerpt: getPostExcerpt(post.markdown),
    }));
});

//頁碼總數量
const totalPage = computed(() =>
    Math.ceil(postListData.value.length / pageSize)
);
// 固定顯示首尾頁，連續頁碼與首尾之間有缺頁時才加省略號。
const pagination = computed(() => {
    const current = currentRouteId.value;
    const last = totalPage.value;
    const start = Math.max(1, Math.min(current - 1, last - 2));
    const end = Math.min(start + 2, last);
    const items = [
        {
            label: "上一頁",
            page: current - 1,
            icon: ChevronLeftIcon,
            disabled: current === 1,
        },
    ];

    function addPage(page) {
        items.push({ label: `第 ${page} 頁`, page });
    }

    if (start > 1) addPage(1);
    if (start > 2) items.push({ label: "前方省略", ellipsis: true });
    for (let page = start; page <= end; page++) addPage(page);
    if (end < last - 1) items.push({ label: "後方省略", ellipsis: true });
    if (end < last) addPage(last);

    items.push({
        label: "下一頁",
        page: current + 1,
        icon: ChevronRightIcon,
        disabled: current === last,
    });
    return items;
});
</script>
