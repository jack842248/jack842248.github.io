---
title: Vue2課程(20)：Mixin混合共用邏輯
date: 2021-06-20
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
## 將元件的相同的邏輯取出再混入
1. 將兩個元件的data和mounted都取出。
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
      isShow: true
    }
  },
  mounted(){
    setTimeout(()=>{
      this.isShow = false;
    },3000)
  },
  template:`
    <div v-if="isShow" class="alert alert-success">成功彈跳訊息</div>            
  `
})

//元件2
Vue.component('alert-danger',{
  data: function(){
    return{
      isShow: true
    }
  },
  mounted(){
    setTimeout(()=>{
      this.isShow = false;
    },3000)
  },
  data: function(){
    return{
      isShow: true
    }
  },
  template: `
    <div v-if="isShow" class="alert alert-danger">失敗彈跳訊息</div>      
  `
})

const app = new Vue({
  el: '#app'
})
```

-----------------------------------------------
2. 用mixin建立共同邏輯。
```html
<div id="app">
  <alert-success></alert-success>
  <alert-danger></alert-danger>
</div>
```
```js
//建立顯示邏輯
const alertState = {
  data: function(){
    return{
      isShow: true
    }
  },
}

//建立關閉邏輯
const autoClose = {
  mounted(){
    setTimeout(()=>{
      this.isShow = false;
    },3000)
  }
}

Vue.component('alert-success',{
  //混入邏輯
  mixins: [alertState, autoClose],
  template:`
    <div v-if="isShow" class="alert alert-success">成功彈跳訊息</div>            
  `
})

Vue.component('alert-danger',{
  //混入邏輯
  mixins: [alertState, autoClose],
  data: function(){
    return{
      isShow: true
    }
  },
  template: `
    <div v-if="isShow" class="alert alert-danger">失敗彈跳訊息</div>      
  `
})

const app = new Vue({
  el: '#app'
})
```

-----------------------------------------------
3. 若component本身就有data則會覆蓋mixin傳來的data。
```html
<div id="app">
  <alert-success></alert-success>
  <alert-danger></alert-danger>
</div>
```
```js
const alertState = {
  data: function(){
    return{
      isShow: true
    }
  },
}

const autoClose = {
  mounted(){
    setTimeout(()=>{
      this.isShow = false;
    },3000)
  },
}

Vue.component('alert-success',{
  mixins: [alertState, autoClose],
  template:`
    <div v-if="isShow" class="alert alert-success">成功彈跳訊息</div>            
  `
})

Vue.component('alert-danger',{
  mixins: [alertState, autoClose],
  data: function(){
    return{
      //元件的data會蓋過mixin傳來的data
      isShow: false,
    }
  },
  template: `
    <div v-if="isShow" class="alert alert-danger">失敗彈跳訊息</div>      
  `
})

const app = new Vue({
  el: '#app'
})
```
