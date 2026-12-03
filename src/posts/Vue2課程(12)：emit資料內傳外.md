---
title: Vue2課程(12)：emit資料內傳外
date: 2021-06-12
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
## 點擊子元件，改變父層資料
* add對應子元件的$emit(可帶參數)。
* addCount對應父層的methods。
```html
<div id="app">
  <add-btn @add="addCount"></add-btn>
  {{ count }}
</div>
```
```js
//子元件
Vue.component('addBtn', {
  methods:{
    handleClick(){
      this.$emit('add',10)     
    }
  },
  template:
  `<button type="button" @click="handleClick">增加</button>`
});

//父層
const app = new Vue({
  el: '#app',
  data:{
    count: 0
  },
  methods:{
    addCount(num){
      this.count = this.count + num;
    }
  }
})
```

-----------------------------------------------
## 點擊子元件的關閉
```html
<div id="app">
  <button type="button" @click="showAlert = true">顯示跳窗</button>
  <alert-component v-if="showAlert" @close="showAlert = false"></alert-component>
</div>
```
```js
//子元件
Vue.component('alert-component', {
    methods:{
      close(){
        this.$emit('close');
      }
    },
  template:
  `
  <div class="alert alert-primary">這是子元件的跳窗
    <button type="button" class="close" @click="close">&times;</button>
  </div>
  `
});

//父層
const app = new Vue({
  el: '#app',
  data:{
    showAlert: false
  }
})
```