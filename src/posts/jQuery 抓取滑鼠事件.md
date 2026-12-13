---
title: jQuery 抓取滑鼠事件
date: 2024-02-02
tags: ["jQuery"]
cover: 'img-cover-jquery.png'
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
## 切換選單
```html
<select>
  <option value="蘋果">蘋果</option>
  <option value="香蕉">香蕉</option>
  <option value="鳳梨">鳳梨</option>
</select>
<p></p>
```
```js
$("select").change(function(e){
  //<p>顯示選單的值
  $("p").text(e.target.value);
});
```

-----------------------------------------------
## 輸入框事件
```js
//焦點所在時
$("input").focus(function(){
  $(this).css("outline","solid 5px green");
});

//離開焦點
$("input").blur(function(){
  $(this).css("outline","solid 5px red");
});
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

-----------------------------------------------
## 經過特定時間後執行
```html
<p>五秒後可關閉廣告<button class="cross" style="display: none">Ｘ</button></p>
```
```js
setTimeout(function(){
  $(".cross").show();
},5000);
```
`setTimeout(動作,幾毫秒);`

-----------------------------------------------
## 每經過特定時間後執行一次
```html
<p>自動登出計時<span class="time">300</span></p>
```
```js
let nowTime = 300;
setInterval(function(){
  nowTime = nowTime - 1; 
  $(".time").text(nowTime);
},1000);
```
`setInterval(動作,幾毫秒);`

-----------------------------------------------
## 倒數計時
```html
<p>自動登出計時<span class="time">300</span></p>
```
```js
let nowTime = 300;
setInterval(function(){
  nowTime = nowTime - 1; 
  $(".time").text(nowTime);
},1000);
```
`setInterval(動作,幾毫秒);`

-----------------------------------------------
## 暫停作用中效果
```js
$("button").click(function(){
  $(".box").stop().sligeToggle(5000);
});
```
`若toggle在展開時點擊，會直接收合`

-----------------------------------------------
## 取消預設行為事件
```html
<a class="link" href="www.google.com">連結</a>
```
```js
$(".link").click(function(){
  event.preventDefault();//取消原本會連到google事件
});
```