---
title: 【jQuery】操作滑鼠事件
date: 2024-02-02
tags: ["jQuery"]
---
## 滑鼠點擊事件
```html
<button type="button">按鈕</button>
```
```js
//當滑鼠點擊一次時
$("button").click(function(){
  $(this).css("background-color","red");
});

//當滑鼠連續點擊兩時
$("button").dblclick(function(){
  $(this).css("background-color","red");
});

//當滑鼠點下去時
$("button").mousedown(function(){
  $(this).css("background-color","red");
});

//當滑鼠下去後又放開時
$("button").mouseup(function(){
  $(this).css("background-color","");
});
```

-----------------------------------------------
## 滑鼠移入、移出事件
```html
<button type="button">按鈕</button>
```
```js
//當滑鼠移入時
$("button").mouseenter(function(){
  $(this).css("background-color","red");
});

//當滑鼠離開時
$("button").mouseleave(function(){
  $(this).css("background-color","");
});

//當滑鼠移入和離開時
$("button").hover(
  function() {
    $(this).css("background-color", "red"); 
  },
  function() {
    $(this).css("background-color", ""); 
  }
);
```

-----------------------------------------------
## 取得游標位置
```js
$(document).mousemove(function(e){
  console.log(e.screenX); //距離 整個瀏覽器視窗 X軸
  console.log(e.screenY); //距離 整個瀏覽器視窗 Y軸
  console.log(e.pageX); //距離 整個html,body X軸
  console.log(e.pageY); //距離 整個html,body Y軸
  console.log(e.clientX); //距離 整個螢幕裝置 X軸
  console.log(e.clientY); //距離 整個螢幕裝置 Y軸
});
```

-----------------------------------------------
## 用圖片替代游標樣式
```html
<div class="cursor">
  <img src="images/mouseImg.png">
</div>
```
```css
html,body{
  cursor: none;
}
.cursor{
  position: fixed;
}
```
```js
$(document).mousemove(function(event){
  let x = event.clientX;
  let y = event.clientY;
  $(".cursor").css({
    left: x + "px",
    top: y +"px"
  })
});
```