---
title: Javascript原生彈跳視窗
date: 2026-05-01
cover: "img-cover-javascript.png"
tags: ["JavaScript"]
---
## 確定彈窗
```js
alert('登入成功');
```

-----------------------------------------------
## 輸入框彈窗
* 第一個參數，標題名稱。
* 第二個參數，inputValue。
* 點擊「確認」回傳「inputValue」，點擊「取消」回傳「null」。
```js
prompt('請輸入姓名','王小明');
```

-----------------------------------------------
## 確認彈窗
```js
confirm('確認是否要登入？');
```

-----------------------------------------------
## 結合應用
```js
const name = prompt('您好請問你的大名','');
const answer = confirm(name+'您確定要登入嗎？')
if(answer){
  alert(name + "，歡迎光臨");
}else{
  alert("歡迎下次再來!");
}
```