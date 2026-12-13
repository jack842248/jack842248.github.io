---
title: React 課程(05)：解構
date: 2026-06-05
tags: ["React"]
cover: "img-cover-react.png"
---
## 物件解構
* 當物件裡的名稱與變數相同時，可簡化成解構寫法。
```js
const apple = {
	name: '蘋果',
	price: 20,
	origin: ['日本','台灣','美國']
}

const name = apple.name;
console.log(name); //蘋果
```
改成解構寫法：
```js
const apple = {
	name: '蘋果',
	price: 20,
	origin: ['日本','台灣','美國']
}

const { name } = apple;
console.log(name);  //蘋果
```
-----------------------------------------------
## 陣列解構
* 陣列解構會依照陣列順序。
```js
const apple = {
	name: '蘋果',
	price: 20,
	origin: ['日本','台灣','美國']
}

const Japan = apple.origin[0];
const Taiwan = apple.origin[1];
console.log(Japan, Taiwan); //日本, 台灣
```
改成解構寫法：
```js
const apple = {
	name: '蘋果',
	price: 20,
	origin: ['日本','台灣','美國']
}

const [ Japan, Taiwan, USA ] = apple.origin;
console.log(Japan, Taiwan); //日本, 台灣
```

-----------------------------------------------
## 解構＋展開方法
* 情境：蘋果資料獨立，其餘合而為一。
```js
const fruits = {
    apple: {
        name: '蘋果',
        price: 20,
        origin: ['日本', '台灣', '美國'],
    },
    banana: {
        name: '香蕉',
        price: 15,
        origin: ['台灣', '菲律賓']
    },
    pineapple: {
        name: '鳳梨',
        price: 45,
        origin: ['台灣', '泰國']
    },
};

const { apple, ...other } = fruits;

console.log(apple); 
//    apple: {
//        name: '蘋果',
//        price: 20,
//        origin: ['日本', '台灣', '美國'],
//    }

console.log(other); 
//    banana: {
//        name: '香蕉',
//        price: 15,
//        origin: ['台灣', '菲律賓']
//    },
//    pineapple: {
//        name: '鳳梨',
//        price: 45,
//        origin: ['台灣', '泰國']
//    }
```

-----------------------------------------------
## 解構＋重新命名
* 若該變數名稱已被佔用時。
```js
const apple = {
	name: '蘋果',
	price: 20,
	origin: ['日本','台灣','美國']
}

//當name 變數已被佔用
let name = '蘋果';

//用appleName 去接收name
const { name: appleName } = apple;

console.log(appleName); //蘋果
```

-----------------------------------------------
## 函數參數解構
```js
const apple = {
	name: '蘋果',
	price: 20,
	origin: ['日本','台灣','美國']
}

function sayApple({ name }){
	console.log('呼叫'+ name); //呼叫蘋果
}

sayApple(apple); 
```

