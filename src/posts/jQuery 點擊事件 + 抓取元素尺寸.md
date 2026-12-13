---
title: jQuery 點擊事件 + 抓取元素尺寸
date: 2024-01-23
tags: ["jQuery"]
cover: 'img-cover-jquery.png'
---
## 抓取元素高度(content-box)
|語法|說明|
|---|---|
|.height()|height|
|.innerHeight()|height + padding|
|.outerHeight()|height + padding+border|
|.outerHeight(true)|height + padding + border + margin|

`先決條件是：box-sizing: content-box`
```html
<button type="button">按鈕</button>
<div class="box"></div>
```
```css
.box{
  width: 50px;
  height: 50px;
  border: solid 5px black;
  padding: 10px;
  margin: 25px;
  background-color: red;

  box-sizing: content-box; /* 引響關鍵 */
}
```
```js
//抓取元素高度
$("button").click(function(){
  let boxHeight = $(".box").height()
  console.log(boxHeight); //50
});

//抓取內部高度
$("button").click(function(){
  let boxHeight = $(".box").innerHeight()
  console.log(boxHeight); //50 + (上下padding:20px)  = 70
});


//抓取整體高度
$("button").click(function(){
  let boxHeight = $(".box").outerHeight()
  console.log(boxHeight); //50 + (上下padding:20px) + (上下border:10px) = 80
});

//抓取外部高度
$("button").click(function(){
  let boxHeight = $(".box").outerHeight(true)
  console.log(boxHeight); //50 + (上下padding:20px) + (上下border:10px) + (上下margin:50px) = 130
});
```

-----------------------------------------------
## 抓取元素高度(border-box)
|語法|說明|
|---|---|
|.height()|height - border - padding|
|.innerHeight()|height - border|
|.outerHeight()|height|
|.outerHeight(true)|height + margin|

`先決條件是：box-sizing: border-box`
```html
<button type="button">按鈕</button>
<div class="box"></div>
```
```css
.box{
  width: 50px;
  height: 50px;
  border: solid 5px black;
  padding: 10px;
  margin: 25px;
  background-color: red;

  box-sizing: border-box; /* 引響關鍵 */
}
```
```js
//抓取元素高度
$("button").click(function(){
  let boxHeight = $(".box").height()
  console.log(boxHeight); //50 - (上下border:10px) - (上下padding:20px) = 20
});

//抓取內部高度
$("button").click(function(){
  let boxHeight = $(".box").innerHeight()
  console.log(boxHeight); //50 - (上下border:10px)  = 40
});

//抓取整體高度
$("button").click(function(){
  let boxHeight = $(".box").outerHeight()
  console.log(boxHeight); //50
});

//抓取外部高度
$("button").click(function(){
  let boxHeight = $(".box").outerHeight(true)
  console.log(boxHeight); //50 + (上下margin) = 100
});
```