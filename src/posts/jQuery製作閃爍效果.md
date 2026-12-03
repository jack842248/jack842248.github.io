---
title: 【jQuery】製作閃爍效果
date: 2024-01-21
tags: ["jQuery"]
---
## 切換顯示或隱藏
```html
<div class="light"></div>
```
```js
let seconds = 0;
setInterval(()=>{

  //每0.1秒就將seconds +1
  seconds = seconds + 1;

  //判斷是否可以配2整除，回傳: 0或1
  if( seconds % 2 ){
    $(".light").css('backgroundColor','red');
  }else{
    $(".light").css('backgroundColor','yellow');
  }
},100)
```
```css
.light{
  width: 20px;
  height: 20px;
}
```