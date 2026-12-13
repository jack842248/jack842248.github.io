import { parseSeries } from "./postNavigation";
import matter from "gray-matter";

let cachedPosts;

export function getBlogPosts() {
    if (cachedPosts) return cachedPosts;

    //取得所有文章
    const postFiles = import.meta.glob("./posts/*.md", {
        eager: true,
        query: "raw",
    });
    //資料轉換
    const postData = Object.keys(postFiles).map((path) => {
        //取得所有文章內容
        const rawContent = postFiles[path].default;
        //區分資訊和內容
        const { data, content } = matter(rawContent);
        //將資訊日期格式化
        const formattedDate =
            data.date instanceof Date
                ? data.date.toISOString().split("T")[0]
                : data.date;
        //將內容只取純文字
        const pureText = content
            .replace(/```[\s\S]*?```/g, "") // 去除程式碼區塊
            .replace(/<[^>]*>/g, "") // 去除 HTML 標籤
            .replace(/[#*`-]/g, "") // 去除 # * ` - 等符號
            .replace(/\n/g, " ") // 換行轉空格
            .trim();
        //取內容前150字元
        const sliceContent = pureText.slice(0, 150) + "...";
        return {
            id: path.split("/").pop().replace(".md", ""),
            title: data.title,
            date: formattedDate,
            content: sliceContent,
            markdown: content,
            series: parseSeries(data.title),
            tags: data.tags,
            cover: data.cover || 'img-cover-bootstrap.png',
        };
    });

    //文章以日期最新排序
    postData.sort((a, b) => {
        return new Date(b.date) - new Date(a.date);
    });

    const groups = new Map();
    for (const post of postData) {
        for (const tag of post.tags) {
            if (!groups.has(tag)) groups.set(tag, []);
            groups.get(tag).push(post.id);
        }
    }

    const tagsData = Array.from(groups, ([name, posts]) => ({
        name, posts, count: posts.length,
    })).sort((a, b) => a.name.localeCompare(b.name));

    cachedPosts = { postData, tagsData };
    return cachedPosts;
}
