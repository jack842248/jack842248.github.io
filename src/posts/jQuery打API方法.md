---
title: 【jQuery】打API方法
date: 2024-01-26
tags: ["jQuery"]
---
## 取得假用戶資料
* methods發送api方式：
  * GET 讀取
  * POST 新增
  * PUT 更新
  * DELETE 刪除
* data的參數會放在路由最後=的地方，下方範例：https://randomuser.me/api/?gender=female&results=5
```html
<div class="card">
  <div class="card-header">
    <div class="card-top-img">
      <img class="img-fluid" alt="">
    </div>
  </div>
  <div class="card-body">
    <h3 class="card-title"></h3>
  </div>
</div>
```
```js
$.ajax({
  url: "https://randomuser.me/api/",
  dataType: 'json', //格式
  data:{
    gender: "female", //只取女生
    results: 5 //一次取得幾筆
  },
  method: "GET", //api請求方式
  success: function(res){
    $('.img-fluid').attr('src',res.results[0].picture.large);
    $('.card-title').text(
      res.results[0].name.title
      +res.results[0].name.first
      +res.results[0].name.last
    )
  }
})
```