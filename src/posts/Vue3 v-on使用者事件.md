---
title: Vue3 v-on使用者事件
date: 2024-12-17
cover: "img-cover-vue3.png"
tags: ["Vue3"]
---
## 效果切換按鈕
```html
<div id="app">
  <div class="box" :class="{ rotate : isTransform }"></div>
  <button type="button" @click="changeClass">按鈕</button>
</div>
```
```css
.box{
  width: 40px;
  height: 40px;
  border: solid 1px #cccccc;
}
.rotate{
  transform: rotate(45deg);
}
```
```js
Vue.createApp({
  data(){
    return{
      isTransform: true
    }
  },
  methods:{
    changeClass(){
      this.isTransform = !this.isTransform;
    }
  }
}).mount("#app");
```

-----------------------------------------------
## 效果切換按鈕(帶參數)
```html
<div id="app">
  <div class="box" :class="{ rotate : isTransform }"></div>
  <button type="button" @click="changeClass('isTransform')">按鈕</button>
</div>
```
```css
.box{
  width: 40px;
  height: 40px;
  border: solid 1px #cccccc;
}
.rotate{
  transform: rotate(45deg);
}
```
```js
Vue.createApp({
  data(){
    return{
      isTransform: true
    }
  },
  methods:{
    changeClass(item){
      this[item] = !this[item];
    }
  }
}).mount("#app");
```

-----------------------------------------------
## 驗證表單＋事件綁定在表單本身上
```html
<div id="app">
  <form @submit.prevent="submitForm">
    <input type="text">
    <button>按鈕</button>
  </form>
</div>
```
```js
Vue.createApp({
  methods:{
    submitForm(){
      console.log("表單已送出")
    }
  }
}).mount("#app");
```
`只有綁定@submit會有表單原生的轉跳事件，需要使用.prevent`

-----------------------------------------------
## 動態事件
```html
<div id="app">
  <button type="button" @[event]="dynamicEvent">按鈕</button>
</div>
```
```js
Vue.createApp({
  data(){
    return{
      event: "click"
    }
  },
  methods:{
    dynamicEvent(){
      console.log("這是一個動態事件")
    }
  }
}).mount("#app");
```

-----------------------------------------------
## 動態物件方法
```html
<div id="app">
  <button type="button" @="{
    mousedown: down,
    mouseup: up
  }">按鈕</button>
</div>
```
```js
Vue.createApp({
  methods:{
    down(){
      console.log("按下");
    },
    up(){
      console.log("放開")
    }
  }
}).mount("#app");
```
`當按下按鈕時不放，出現"按下";鬆開滑鼠左鍵後，出現"放開"`