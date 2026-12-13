---
title: jQuery 實作數量選擇器
date: 2024-02-06
tags: ["jQuery"]
cover: 'img-cover-jquery.png'
---
## 數量選擇器
```html
<button type="button" class="reduce">－</button>
<span>0</span>
<button type="button" class="add">＋</button>
```
```js
//數量初始值
let num = 0;

$(".reduce").click(function(){
  //每次點擊數量-1，num = num - 1;
  num-=1;
  $("span").text(num);
});

$(".add").click(function(){
  //每次點擊數量+1，num = num + 1;
  num+=1;
  $("span").text(num);
});
```