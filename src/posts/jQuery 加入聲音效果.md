---
title: jQuery 加入聲音效果
date: 2024-03-01
tags: ["jQuery"]
cover: 'img-cover-jquery.png'
---
## 音樂播放按鈕
```html
<button type="button" id="btn-play">點擊播放音樂</button>
```
```js
var button_audio = new Audio("網址");

$("#btn-play").click(function(){
  button_audio.play();
});
```