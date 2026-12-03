---
title: 【jQuery】操作表單方法
date: 2024-02-02
tags: ["jQuery"]
---
## 抓取input裡的值
```html
<button type="button">按鈕</button>
<input type="text" value="蘋果">
```
```js
//使用.attr()方法
$("button").click(function(){
  let inputValue =  $("input").attr("value");
  console.log(inputValue); //蘋果
});

//使用.val()方法
$("button").click(function(){
  let inputValue =  $("input").val(); //給空表示取值，若有填寫等於給值
  console.log(inputValue); //蘋果
});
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