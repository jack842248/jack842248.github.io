---
title: 【jQuery】滾動視窗並抓取偏移距離
date: 2024-02-05
tags: ["jQuery"]
---
## 抓取滾動時，視窗對上方距離多少
```js
$(window).scroll(function() {
  let windowTop = $(window).scrollTop();
  console.log(windowTop);
});
```