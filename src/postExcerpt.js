import MarkdownIt from "markdown-it";

const md = new MarkdownIt({ html: true, linkify: true });

function inlineText(tokens) {
    return tokens.map(token => {
        if (token.type === "code_inline") return token.content;
        if (token.type === "text") {
            // 清除未成對的反引號與含空格、未被解析的連結。
            return token.content
                .replace(/(?<![+＋])`+/g, "")
                .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
        }
        if (token.type === "softbreak" || token.type === "hardbreak") return "\n";
        if (token.type === "image") return " ";
        if (token.type === "html_inline" && /^<br\b/i.test(token.content)) return " ";
        return "";
    }).join("")
        .replace(/(?:https?:\/\/|www\.)[^\s，。！？；、（）]+/gi, "")
        // 部分舊文章的編號後未留空格，Markdown 會當成普通段落。
        .replace(/(?:^|\n)\s*\d+(?:[.．](?!\d)|[、)）])\s*/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

export function getPostExcerpt(markdown) {
    const paragraphs = [];
    const cells = [];
    const tokens = md.parse(markdown, {});
    for (const [index, token] of tokens.entries()) {
        if (token.type !== "inline") continue;
        const parent = tokens[index - 1].type;
        if (parent !== "paragraph_open" && parent !== "td_open") continue;

        const text = inlineText(token.children);
        if (!text || /^資料來源[：:]$/.test(text)) continue;
        if (parent === "td_open") cells.push(text);
        else paragraphs.push(text);
    }
    return (paragraphs.length ? paragraphs : cells).join(" ");
}
