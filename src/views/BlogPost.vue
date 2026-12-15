<template>
    <div
        v-if="postInfo"
        class="w-full grow border-l border-l-neutral-200 px-3 py-5 overflow-auto"
    >
        <div class="flex items-start mb-2">
            <div class="w-1 h-6 rounded bg-emerald-700 shrink-0 m-1 mr-2"></div>
            <h1 class="min-w-0 flex-1 wrap-anywhere text-xl font-bold leading-8 sm:text-2xl">
                {{ postInfo.title }}
            </h1>
            <Router-link
                :to="{
                    name: 'list',
                    params: { id: page || 1 },
                    query: listQuery,
                    state: { listTop: route.meta.listTop },
                }"
                class="group flex items-center text-neutral-600 bg-neutral-100 hover:bg-emerald-700 rounded p-2 ml-3 shrink-0"
            >
                <ChevronDoubleLeftIcon
                    class="size-4 group-hover:text-neutral-100"
                ></ChevronDoubleLeftIcon>
                <span class="text-xs group-hover:text-neutral-100">回列表</span>
            </Router-link>
        </div>
        <p class="text-sm pl-1 mb-1">{{ postInfo.date }}</p>
        <Router-link
            v-for="tag in postInfo.tags"
            :key="tag"
            :to="{ name: 'list', params: { id: 1 }, query: { tag } }"
            class="article-tag"
            >#{{ tag }}
        </Router-link>
        <hr class="my-4" />

        <!-- 文章內容 -->
        <VueMarkdown
            v-if="postContent"
            :source="postContent"
            :options="markdownOptions"
            @click="copyCode"
            class="markdown-body"
            :class="{ 'mb-[calc(3.5rem+env(safe-area-inset-bottom))]': prev || next }"
        />
        <nav
            v-if="prev || next"
            aria-label="文章導覽"
            class="fixed left-(--sidebar-width) right-0 bottom-0 z-2 flex justify-between items-center gap-3 border-t border-neutral-200 bg-white/95 px-3 h-[calc(3.5rem+env(safe-area-inset-bottom))] pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(0,0,0,0.06)] backdrop-blur-sm"
        >
            <router-link
                v-if="prev"
                :title="prev.title"
                :to="{
                    name: 'post',
                    params: { id: prev.id },
                    query: route.query,
                }"
                class="group w-1/2 text-neutral-800 flex items-center h-full rounded hover:text-emerald-700"
            >
                <div
                    class="shrink-0 size-6 text-neutral-400 mr-2 group-hover:text-emerald-700"
                >
                    <ArrowLeftIcon></ArrowLeftIcon>
                </div>
                <div class="min-w-0 flex flex-col text-left">
                    <span class="text-xs font-medium">PREV</span>
                    <p class="truncate text-sm">{{ prev.title }}</p>
                </div>
            </router-link>
            <div v-if="prev && next" class="shrink-0 w-1 h-8 bg-secondary"></div>
            <router-link
                v-if="next"
                :title="next.title"
                :to="{
                    name: 'post',
                    params: { id: next.id },
                    query: route.query,
                }"
                class="group w-1/2 text-neutral-800 ml-auto flex justify-end items-center h-full rounded hover:text-emerald-700"
            >
                <div class="min-w-0 flex flex-col text-right">
                    <span class="text-xs font-medium text-right">NEXT</span>
                    <p class="truncate text-sm">{{ next.title }}</p>
                </div>
                <div
                    class="shrink-0 size-6 text-neutral-400 ml-2 group-hover:text-emerald-700"
                >
                    <ArrowRightIcon></ArrowRightIcon>
                </div>
            </router-link>
        </nav>
    </div>
    <p v-else class="p-5">
        找不到文章，<RouterLink to="/list/1" class="text-emerald-700"
            >回列表</RouterLink
        >
    </p>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { createHighlighter } from "shiki";
import { useRoute } from "vue-router";
import { getBlogPosts } from "@/blogPosts";
import { getPostNavigation } from "@/postNavigation";
import VueMarkdown from "vue-markdown-render";
import "github-markdown-css/github-markdown-light.css";
import {
    ArrowLeftIcon,
    ArrowRightIcon,
    ChevronDoubleLeftIcon,
} from "@heroicons/vue/20/solid";

//文章格式選項
const markdownOptions = ref({});
const copyTimers = new WeakMap();

async function copyCode(event) {
    const button = event.target.closest("pre.shiki > button.copy-code");
    if (!button || button.disabled) return;
    const code = button.parentElement.querySelector("code");
    if (!code) return;

    clearTimeout(copyTimers.get(button));
    button.disabled = true;
    try {
        await navigator.clipboard.writeText(code.textContent);
        button.dataset.state = "success";
        button.ariaLabel = "已複製";
    } catch {
        button.dataset.state = "error";
        button.ariaLabel = "複製失敗";
    } finally {
        button.disabled = false;
        copyTimers.set(
            button,
            setTimeout(() => {
                delete button.dataset.state;
                button.ariaLabel = "複製";
            }, 2000)
        );
    }
}
const route = useRoute();
const { page, ...listQuery } = route.query;
const { postData } = getBlogPosts();
const postInfo = postData.find((post) => post.id === route.params.id);
const { prev, next } = getPostNavigation(postData, postInfo, route.query.tag);
const postContent = ref("");

onMounted(async () => {
    const highlighter = await createHighlighter({
        themes: ["one-dark-pro"],
        langs: [
            "html",
            "css",
            "scss",
            "sass",
            "js",
            "vue",
            "json",
            "toml",
            "vue",
            "bash",
            "markdown",
        ],
    });
    markdownOptions.value = {
        html: true,
        linkify: true,
        typographer: true,
        highlight: (code, lang) => {
            return highlighter.codeToHtml(code.replace(/\r?\n$/, ""), {
                lang: lang || "text",
                theme: "one-dark-pro",
                transformers: [
                    {
                        pre(node) {
                            if (lang === "text" && /[├└]── /.test(code)) {
                                node.properties["data-tree"] = "true";
                            }
                            node.children.push({
                                type: "element",
                                tagName: "button",
                                properties: {
                                    type: "button",
                                    className: ["copy-code"],
                                    ariaLabel: "複製",
                                    ariaLive: "polite",
                                },
                                children: [],
                            });
                        },
                    },
                ],
            });
        },
    };

    postContent.value = postInfo?.markdown;
});
</script>
