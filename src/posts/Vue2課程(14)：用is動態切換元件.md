---
title: Vue2課程(14)：用is動態切換元件
date: 2021-06-14
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
## 點擊按鈕切換元件，並且可關閉
* 用:is動態屬性去綁定元件名稱。
* 使用component標籤可不被輸出。
* 子元件關閉可利用:is回傳null讓元件名稱消失。
```html
<div id="app">
  <button type="button" @click="currentComponent = 'alert-success'">成功彈窗</button>
  <button type="button" @click="currentComponent = 'alert-danger'">失敗彈窗</button>
  <component :is="currentComponent" @close="currentComponent = null"></component>
</div>
```
```js
//成功彈窗
Vue.component('alert-success', {
  methods:{
    close(){
      this.$emit('close');
    }
  },
  template:
  `
  <div class="alert alert-success">這是成功彈窗
    <button type="button" class="close" @click="close">&times;</button>
  </div>
  `
});

//失敗彈窗
Vue.component('alert-danger', {
  methods:{
    close(){
      this.$emit('close');
    }
  },
  template:
  `
  <div class="alert alert-danger">這是錯誤彈窗
    <button type="button" class="close" @click="close">&times;</button>
  </div>
  `
});

//父層
const app = new Vue({
  el: '#app',
  data:{
    currentComponent: 'alert-success',
  }
})
```