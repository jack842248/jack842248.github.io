---
title: dialog彈跳視窗
date: 2026-05-01
cover: "img-cover-html.png"
tags: ["HTML"]
---
## 瀏覽器內建的彈窗
* z-index層級直接最高。
* 內建「偽元素」可自定義背景。
```html
<dialog id="myDialog">
    <p>恭喜您，登入成功！</p>
    <button onclick="document.getElementById('myDialog').close()">關閉</button>
</dialog>
```
```js
document.getElementById('myDialog').showModal();
```
```css
dialog::backdrop {
    background-color: rgba(0, 0, 50, 0.6);
    backdrop-filter: blur(3px);
}
```