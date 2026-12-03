---
title: Javascript計時器
date: 2026-05-01
cover: "img-cover-javascript.png"
tags: ["JavaScript"]
---
## 倒數5秒，後做一次某事
* setTimeout(動作,幾毫秒)
```html
<p>
  <span id="countdown"></span>秒後可關閉廣告
  <button class="cross" style="display: none">Ｘ</button>
</p>
```
```js
let seconds = 5;

document.getElementById('countdown').textContent = seconds;

const timer = setTimeout(()=>{
  //清除計時器
  clearTimeout(timer);

  $(".cross").show();

},5000)
```

-----------------------------------------------
## 倒數100秒(每一秒都做某事)
```html
<p>
  <span id="countdown"></span>
  自動登出
</p>
```
```js
let seconds = 100;
const timer = setInterval(()=>{
  document.getElementById('countdown').textContent = `倒數${seconds}秒後`;
  seconds = seconds - 1;
  if(seconds < 0){
    //清除計時器
    clearInterval(timer)
    document.getElementById('countdown').textContent = `登出!`;
  }
},1000)
```