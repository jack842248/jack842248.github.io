export function parseSeries(title) {
    const match = title.match(/^(.+?)[(（](\d+)[)）]\s*[:：]\s*(.+)$/);
    if (!match) return null;

    const [, name, number, subtitle] = match;
    return { name, number: Number(number), label: name + '(' + number + ')', subtitle };
}

// postData 沿用文章列表的發布日期降冪順序。
export function getPostNavigation(postData, current, tag) {
    if (!current) return {};

    if (current.series) {
        const lessons = postData
            .filter(post => post.series?.name === current.series.name)
            .sort((a, b) => a.series.number - b.series.number);
        const index = lessons.indexOf(current);
        return { prev: lessons[index - 1], next: lessons[index + 1] };
    }

    const posts = tag && current.tags.includes(tag)
        ? postData.filter(post => post.tags.includes(tag))
        : postData;
    const index = posts.indexOf(current);
    return { prev: posts[index + 1], next: posts[index - 1] };
}
