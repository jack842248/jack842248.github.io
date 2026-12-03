---
title: JavaScript操作Object方法
date: 2026-01-23
cover: "img-cover-javascript.png"
tags: ["JavaScript"]
---
* 假設拿到的資料格式：
```js
const tagCounts = {
  css: 3,
  js: 4,
  vue: 4,
  git: 2
};
```
## Object.keys(obj)
* 只拿物件裡的每一個`名稱`
```js
const tagData = Object.keys(tagCounts);
console.log(tagData); //['css', 'js', 'vue', 'git']
```
-----------------------------------------------
## Object.values(obj)
* 只拿物件裡的每一個`值`
```js
const tagData = Object.values(tagCounts);
console.log(tagData); //[3, 4, 4, 2]
```

-----------------------------------------------
## Object.entries(obj)
* `名稱`跟`值`都一起拿
```js
const tagData = Object.entries(tagCounts);
console.log(tagData);

//結果
//[
//  ['css', 3],
//  ['js', 4],
//  ['vue', 4],
//  ['git', 2]
//]
```

-----------------------------------------------
## Object.entries(obj)+map(item...)
* 先搭配map看看結果會拿到什麼
```js
const tagData = Object.entries(tagCounts).map(item=>{
    console.log(item)
})

//結果
//--> ['css', 3]
//--> ['js', 4]
//--> ['vue', 4]
//--> ['git', 2]
```

-----------------------------------------------
## Object.entries(obj)+map(([key,value])...)
* 用`([key,value])`分別對`名稱`和`值`進行拆解：
  * const key = item[0]，key是陣列中的第一項資料
  * const value = item[1]，value是陣列中的第二項資料
```js
const tagData = Object.entries(tagCounts).map(([key,value]))=>{
    return{
        name: key,
        count: value
    }
}
console.log(tagData);

//結果
//[
//    { name: 'css', count: 3 },
//    { name: 'js', count: 4 },
//    { name: 'vue', count: 4 },
//    { name: 'git', count: 2 },
//]
```