---
title: 【jQuery】控制動畫效果
date: 2024-01-22
tags: ["jQuery"]
---
## animate用法介紹
* $(selector).animate(properties, duration, easing, callback);
  * properties(必填): {css樣式組}
  * duration(可選): 持續時間
  * easing(可選): 動畫加速方式
  * callback(可選): function(){}

-----------------------------------------------
## 動態樣式支援類型
|類型|css|
|---|---|
|支援的屬性|height、width、opacity、margin、padding、left、top、right、bottom、fontSize、borderWidth、scrollTop、scrollLeft|
|不支援的屬性|backgroundColor、color、borderColor、boxShadow、textShadow|

`原本background-color要改用駝峰式寫法backgroundColor`

-----------------------------------------------
## 動態改變樣式
```js
//改變字體大小
$("button").click(function(){
  $("p").animate({fontSize:"3rem"},2000);
});

//推移距離與寬度
$("button").click(function(){
  $("p").animate({marginTop:"100px",width:"10px"},3000);
});

//接續其他動作用法
$("button").click(function(){
  $("p").animate({paddingLeft: "300px" }, 400, function() {
    console.log("動畫完成後執行此操作")
  });
});
```

-----------------------------------------------
## 動態改變樣式(進階用法)
```js
//一次執行多組動畫
$("button").click(function(){
  $("p").animate({fontSize:"3rem"},2000)
        .animate({paddingLeft: "50px" }, 600);
});

//一次執行多組動畫，中間延遲2秒
$("button").click(function(){
  $("p").animate({fontSize:"3rem"},2000)
        .delay(2000)
        .animate({paddingLeft: "50px" }, 600);
});
```

-----------------------------------------------
## 動態改變背景顏色
* 需要再額外引入jQuery.ui
```js
<script src="https://code.jquery.com/ui/1.12.1/jquery-ui.js"></script>
```
```html
<button type="button">按鈕</button>
<p>這段文字會隱藏</p>
```
```js
$("button").click(function(){
  $("p").animate({backgroundColor:"red"},3000);
});
```

-----------------------------------------------
## 延遲效果
```js
$(".box").delay(0).slideDown();
$(".box").delay(1000).slideDown();
$(".box").delay(2000).show(0);
```
`show()若不給時間，會直接出現`

-----------------------------------------------
## 停止動畫效果
```html
<button class="start-btn">開始</button>
<button class="stop-btn">停止</button>
<p>文字</p>
```
```js
$(".start-btn").click(function(){
  $("p").animate({ fontSize: "3rem" }, 2000)
        .animate({ paddingLeft: "100px" }, 2000);
});
$(".stop-btn").click(function(){

  //立即停止當下動畫，開始下一個動畫
  // $("p").stop(false, false);

  //暫停於當下
  $("p").stop(true, false);

  //停止當下動畫，接續下一個動畫
  // $("p").stop(false, true);

  //立即停止當下動畫，後續取消
  // $("p").stop(true, true);
});
```