---
title: 【jQuery】抓取不同層級元素
date: 2024-01-26
tags: ["jQuery"]
---
## 找父層元素(parent、parents)
|語法|說明|
|---|---|
|.parent()|抓取父層|
|.parents()|抓取父層以外的全部|
|.parentUntil()|抓取父層以外的元素(但不包含括弧內的)|

```html
<nav>
  <ul>
    <li class="nav-item">
      <a class="nav-link" href="#">蘋果</a>
    </li>
    <li class="nav-item">
      <a class="nav-link" href="#">香蕉</a>
    </li>
    <li class="nav-item">
      <a class="nav-link" href="#">鳳梨</a>
    </li>
  </ul>
</nav>
```
```js
//點擊<a>連結，對外層<li>作用
$(".nav-link").click(function(){
  $(this).parent().css("background-color","red");
});

//點擊<a>連結，對外層<li>、<ul>、<nav>、<body>、<html>作用
$(".nav-link").click(function(){
  $(this).parents().css("background-color","red");
});

//點擊<a>連結，對外層<li><ul>都作用
$(".nav-link").click(function(){
  $(this).parentsUntil("nav").css("background-color","red");
});
```
`.parents()會包括body、html`

-----------------------------------------------
## 找子層元素(find)
* 無限向下查找。
```html
<nav>
  <ul>
    <li class="nav-item">
      <a class="nav-link" href="#">
        <span>蘋果</span>
      </a>
    </li>
  </ul>
</nav>
```
```js
$("ul").find('.nav-link').css("background-color","red");
```

-----------------------------------------------
## 找子層元素(children)
* 只向下找一層。
```html
<nav>
  <ul>
    <li class="nav-item">
      <a class="nav-link" href="#">
        <span>蘋果</span>
      </a>
    </li>
  </ul>
</nav>
```
```js
$(".nav-item").children('.nav-link').css("background-color","red");
```

-----------------------------------------------
## 找同層元素(siblings)
```html
<nav>
  <ul>
    <li class="nav-item">
      <a class="nav-link" href="#">蘋果</a>
      <a class="nav-link" href="#">香蕉</a>
      <a class="nav-link" href="#">鳳梨</a>
    </li>
  </ul>
</nav>
```
```js
//對其他link上色
$(".nav-link").click(function(e){
  console.log($(this).siblings().css('background-color','red'))
});
```

-----------------------------------------------
## 只有被點擊的那一項有效果，再點其他的效果取消
```html
<nav>
  <ul>
    <li class="nav-item">
      <a class="nav-link" href="#">蘋果</a>
    </li>
    <li class="nav-item">
      <a class="nav-link" href="#">香蕉</a>
    </li>
    <li class="nav-item">
      <a class="nav-link" href="#">鳳梨</a>
    </li>
  </ul>
</nav>
```
```js
$(".nav-link").click(function(){
  $(this).css("background-color","red").parent() //找到<li>
        .siblings() //找到自己以外的<li>
        .find('.nav-link') //底下的<a>
        .css("background-color","transparent");
});
```