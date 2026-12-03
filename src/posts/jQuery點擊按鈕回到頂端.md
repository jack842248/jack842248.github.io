---
title: 【jQuery】點擊按鈕回到頂端
date: 2024-02-07
tags: ["jQuery"]
---
## 回到頂端
```html
<button
  id="goTop"
  type="button"
  class="fixed-top bottom-0 right-0"
  >回到頂端
</button>
```
```js
$("#goTop").click(function(e){
  e.preventDefault();
  $('html').animate({scrollTop:0},1000)
});
```