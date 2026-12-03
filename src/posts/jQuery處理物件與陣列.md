---
title: 【jQuery】處理物件與陣列
date: 2024-02-04
tags: ["jQuery"]
---
## 陣列資料格式
```js
//陣列型式1
const fruits = [];
fruits[0] = "蘋果";
fruits[1] = "香蕉";
fruits[2] = "鳳梨";

//陣列型式2
const menu = ["蘋果","香蕉","鳳梨"];
```

-----------------------------------------------
## 將陣列資料塞進html
```html
<ul id="menu"></ul>
```
```js
const fruits = ["蘋果","香蕉","鳳梨"];

//基礎寫法
$("#menu").append("<li>"+fruits[0]+"</li>");
$("#menu").append("<li>"+fruits[1]+"</li>");
$("#menu").append("<li>"+fruits[2]+"</li>");

//for迴圈寫法
for(let i=0;i<3;i++){
  $("#menu").append("<li>"+fruits[i]+"</li>");
}
```
### 編譯結果：
```html
<ul id="menu">
  <li>蘋果</li>
  <li>香蕉</li>
  <li>鳳梨</li>
</ul>
```
`for(從第幾個開始,到第幾個結束,每一次要間隔多少)`

-----------------------------------------------
## 物件資料格式
```js
//物件型式1
const shop = {};
shop.name = "瑞春水果店";
shop.addr = "高雄市五甲路";
shop.phone = "07 1234567";

//物件型式2
const shop = {
  name: "瑞春水果店",
  addr: "高雄市五甲路",
  phone: "07 1234567"
}
```

-----------------------------------------------
## 列印物件所有資料
```html
<ul id="shop"></ul>
```
```js
const shop = {
  name: "瑞春水果店";
  address: "高雄市五甲路";
  phone: "07 1234567";
  fruits: ["蘋果","香蕉","鳳梨"];
}

$("#shop").append("<li>"+shop.name+"</li>");
$("#shop").append("<li>"+shop.address+"</li>");
$("#shop").append("<li>"+shop.phone+"</li>");

//傳統寫法
const html_fruits = "";
html_fruits+= "<ul>";
for(let i=0 ; i<shop.fruits.length ; i++){
  html_fruits+= "<li>"+shop.fruits[i]+"</li>";
}
html_fruits+= "</ul>";
$("#shop").append("<li>商品菜單："+html_fruits+"</li>");

//樣板字面值+map寫法
$("#shop").append(
  `<li>商品菜單：<ul>${shop.fruits.map(item => `<li>${item}</li>`).join('')}</ul></li>`);
```