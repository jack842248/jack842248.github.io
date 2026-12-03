---
title: Vue3 v-bind屬性綁定
date: 2024-12-13
cover: "img-cover-vue3.png"
tags: ["Vue3"]
---
## v-bind 圖片綁定
```html
<div id="app">
  <img :src="apple.imgUrl" :title="apple.name" :alt="apple.name">
</div>
```
```js
Vue.createApp({
  data(){
    return{
        apple: {
          name: "蘋果",
          imgUrl: "https://waapple.org/wp-content/uploads/2021/06/Variety_Cosmic-Crisp-transparent-658x677.png"
        }
    }
  }
}).mount("#app");
```

-----------------------------------------------
## v-bind + input + readonly
```html
<div id="app">
  {{ isReadonly }}
  <input type="text" :readonly="isReadonly">
  <button type="button" @click="changeReadonly">切換狀態</button>
</div>
```
```js
Vue.createApp({
  data(){
    return{
        isReadonly: true
    }
  },
  methods:{
    changeReadonly(){
        this.isReadonly = !this.isReadonly;
    }
  }
}).mount("#app");
```

-----------------------------------------------
## v-bind + input + dynamic
```html
<div id="app">
  {{ dynamic }}
  <input type="text" :[dynamic]>
  <button type="button" @click="changeStatus">切換狀態</button>
</div>
```
```js
Vue.createApp({
  data(){
    return{
        dynamic: 'disabled'
    }
  },
  methods:{
    changeStatus(){
      //this.dynamic現在等於disabled嗎？是的話就變成readonly，不是的話就變成disabled
      this.dynamic = this.dynamic === 'disabled' ? 'readonly' : 'disabled';
    }
  }
}).mount("#app");
```