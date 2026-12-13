---
title: JS 核心篇(5)：運算子
date: 2021-03-05
tags: ["JavaScript"]
cover: 'img-cover-javascript.png'
---
## 一元運算子
```js
delete a;
typeof a;
```

-----------------------------------------------
## 二元運算子
```js
let a;
a = 1 + 1;
console.log(a);  //2
//先執行 1 + 1;
//再執行 a = 2;
```

-----------------------------------------------
## 三元運算子
* 問號前面是判斷的值，若**成立**就會回傳分號前面的值，若**不成立**就會回傳分號後面的值。
```js
const isApple = true;

function sayFruit() {
  console.log(isApple ? '蘋果' : '香蕉');
}

sayFruit(); //蘋果
//判斷式 ? 表達式1 : 表達式2 ;
//(判斷式)成立/不成立，執行{表達式1}/{表達式2}。
```