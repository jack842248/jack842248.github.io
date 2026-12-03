---
title: Vue2課程(18)：Extend元件建構器
date: 2021-06-18
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
## 將相似的元件建立共用
1. 若建立元件時，發現兩個彈跳視窗都長得非常相似。
```html
<div id="app">
  <alert-success></alert-success>
  <alert-danger></alert-danger>
</div>
```
```js
//元件1
Vue.component('alert-success',{
  data: function(){
    return{
      message: '彈跳訊息'
    }
  },
  template:`
    <div class="alert alert-success">成功{{ message }}</div>            
  `
})

//元件2
Vue.component('alert-danger',{
  data: function(){
    return{
      message: '彈跳訊息'
    }
  },
  template: `
    <div class="alert alert-danger">失敗{{ message }}</div>      
  `
})

const app = new Vue({
  el: '#app'
})
```

-----------------------------------------------
2. 利用extend將元件的資料合併。
```html
<div id="app">
  <alert-success></alert-success>
  <alert-danger></alert-danger>
</div>
```
```js
//元件建構
const baseAlert = Vue.extend({
  data: function(){
    return{
      message: '彈跳訊息'
    }
  },
})

Vue.component('alert-success',{
  //繼承元件
  extends: baseAlert,
  template:`
    <div class="alert alert-success">成功{{ message }}</div>            
  `
})

Vue.component('alert-danger',{
  //繼承元件
  extends: baseAlert,
  template: `
    <div class="alert alert-danger">失敗{{ message }}</div>      
  `
})

const app = new Vue({
  el: '#app'
})
```

-----------------------------------------------
3. 若元件本身另有其他data或方法，也不會取代。
```html
<div id="app">
  <alert-success></alert-success>
  <alert-danger></alert-danger>
</div>
```
```js
const baseAlert = Vue.extend({
  data: function(){
    return{
      message: '彈跳訊息'
    }
  },
})

Vue.component('alert-success',{
  extends: baseAlert,
  template:`
    <div class="alert alert-success">成功{{ message }}</div>            
  `
})

Vue.component('alert-danger',{
  extends: baseAlert,
  //元件自身的data
  data: function(){
    return{
      seconds: 3
    }
  },
  template: `
    <div class="alert alert-danger">失敗{{ message }}，{{ seconds }}後轉跳頁面</div>      
  `
})

const app = new Vue({
  el: '#app'
})
```