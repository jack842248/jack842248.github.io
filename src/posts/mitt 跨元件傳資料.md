---
title: mitt 跨元件傳資料
date: 2024-12-30
tags: ["Vue3"]
cover: "img-cover-vue3.png"
---
## 使用mitt套件
1. 引入[mitt的CDN](https://unpkg.com/mitt/dist/mitt.umd.js)
2. 定義mitt套件
3. 在發送資料元件的方法上使用emit(自訂事件名稱,要傳的資料)
4. 在接收資料元件的created方法上使用emit(自訂事件名稱,函式)
```html
<div id="app">
  <show-component></show-component>
  <send-component></send-component>
</div>
```
```js
const emitter = mitt();

const app = Vue.createApp({})

app.component('show-component',{
  data(){
    return{
      item:{}
    }
  },
  created(){
    emitter.on("fruitsData",(item)=>{
      this.item = item;
    })
  },
  template:`
    <div class="card">
      <div class="card-body">
        {{ item }}
      </div>
    </div>
  `
})

app.component('send-component',{
  data(){
    return{
      data:{
        name: "蘋果"
      }
    }
  },
  methods:{
    sendData(){
      emitter.emit("fruitsData",this.data)
    }
  },
  template:`
    <button type="button" @click="sendData">按鈕</button>
  `
})

app.mount("#app");
```