---
title: Vue2課程(1)：認識Vue
date: 2021-06-01
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
## 認識Vue
* 是 Javascript 為主的 Library 。
* 前端的函式庫(可掛載插件)。
* Vue.js是以資料狀態操作畫面，偏向 MVVM 軟體設計模式。
* 是使用資料狀態來操作畫面。

-----------------------------------------------
* MVVM(Model View ViewModel)
* [視圖]→發送請求→[控制器]→[模型]→[資料庫]→回傳資料→[模型]→[控制器]→渲染→[視圖]

|英文|Model|View|Controller|Database|
|---|---|---|---|---|
|中文|模型|視圖|控制器|資料庫|

-----------------------------------------------
* MVC(Model View Controller)
* [視圖]←綁定→[資料聯繫器]→←[模型]

|英文|Model|View|ViewModel|
|---|---|---|---|
|中文|模型|視圖|資料聯繫器|

-----------------------------------------------
## 生命週期
|英文|中文|說明|
|---|---|---|
||開始創建|
|beforeCreate|準備載入資料|
||數據觀測建立|
|created|載入資料|要載入AJAX要在這階段之後|
||編譯模板|
|beforeMount|準備繪製元件|
||模板建立完成|
|mounted|繪製元件|要操作DOM元素要在這階段之後|
||資料變動|
|updated|更新資料時觸發|
|activated||有\<keep-alive>時才會觸發|
|deactivated||有\<keep-alive>時才會觸發|
|beforeDestroy|準備移除資料|
||移除觀測、子元件、監聽事件|
|destroyed|移除資料|