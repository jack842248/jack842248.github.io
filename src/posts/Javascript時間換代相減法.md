---
title: Javascript時間換代相減法
date: 2026-05-01
cover: "img-cover-javascript.png"
tags: ["JavaScript"]
---
## 計算剩下天數
* 2016/10/24到2016/10/30還剩下幾天？
* parseInt()取正整數

```js
const startDate = new Date("2016-10-30T00:00:00.00Z");

const endDate = new Date('2016/10/14');

//1000:毫秒；60秒；60分鐘；24小時 = 1天
const daysDifference = parseInt((startDate - endDate) / 1000 /60 /60 /24);

console.log(daysDifference); //16
```
