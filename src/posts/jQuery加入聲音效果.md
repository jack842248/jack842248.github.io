---
title: 【jQuery】加入聲音效果
date: 2024-03-01
tags: ["jQuery"]
---
## 音樂播放按鈕
```html
<button type="button" id="play">點擊播放音樂</button>
```
```js
var music = new Audio("網址");

$("#play").click(function(){
  music.play();
});
```