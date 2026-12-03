---
title: Vue2課程(11)：props資料外傳內
date: 2021-06-11
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
## 資料外傳內(純顯示)
* 若資料純顯示，可直接使用傳入的變數。
* v-bind屬性名稱遇到大寫時要轉成「-小寫」。
```html
<div id="app">
  <alert-component :item="message"></alert-component>
</div>
```
```js
//子元件
Vue.component('alert-component', {
  props: ['item'],
  template:
  `
  <div class="alert alert-info" role="alert">{{ item }}</div>
  `
});

//父層
const app = new Vue({
  el:'#app',
  data:{
    message: '這是一個訊息'
  }
});
```

-----------------------------------------------
## 定義props傳入的型別與預設值
* props的型別只能檢查「第一層」，無法檢查物件內的屬性值。
* 預設值只有在「prop沒傳入」時才會生效。
```html
<div id="app">
  <alert-component :item="price"></alert-component>
</div>
```
```js
//子元件
Vue.component('alert-component', {
  props: {
    item:{
      type: Number, //定義型別
      default: 100 //給預設值
    }
  },
  template:
  `
  <div class="alert alert-info" role="alert">{{ item }}元</div>
  `
});

//父層
const app = new Vue({
  el:'#app',
  data:{
    apple:{
      name: '蘋果',
      price: 20
    }
  }
});
```

-----------------------------------------------
## 單向數據流
* 若子元件需要修改props傳來的資料，就必須宣告變數來接。
* 子元件的data必須使用function return。
```html
<div id="app">
  <alert-component :item="message"></alert-component>
</div>
```
```js
//子元件
Vue.component('alert-component', {
  props: ['item'],
  template:
  `
  <input type="text" v-model="item" class="form-control"/>
  `
});

//父層
const app = new Vue({
  el:'#app',
  data:{
    message: '這是一個訊息'
  }
});
```
調整過後：
```html
<div id="app">
  <alert-component :item="message"></alert-component>
</div>
```
```js
//子元件
Vue.component('alert-component', {
  props: ['item'],
  template:
  `
  <input type="text" v-model="newItem" class="form-control"/>
  `,
  data: function(){
    return{
      newItem: this.item
    }
  }
});

//父層
const app = new Vue({
  el:'#app',
  data:{
    message: '這是一個訊息'
  }
});
```

-----------------------------------------------
## 元件的資料尚未取得
* 當父層ajax得資料傳給子元件時，會有時間差，在元件標籤需要使用v-if來確保已有該資料。
```html
<div id="app">
  <alert-component :item="userData"></alert-component>
</div>
```
```js
//子元件
Vue.component('alert-component', {
  props: ['item'],
  template:
  `
  <p>{{ item.phone }}</p>
  `,
  data: function(){
    return{
      newItem: this.item
    }
  }
});

//父層
const app = new Vue({
  el:'#app',
  data:{
    userData: null
  },
  created: async function (){
    try{
      const res = await axios.get('https://randomuser.me/api/');
      this.userData = res.data.results[0]; //電話號碼
    }catch(error){
      console.error(error);
    }
  }
});
```
調整過後：
```html
<div id="app">
  <alert-component v-if="userData" :item="userData"></alert-component>
</div>
```


-----------------------------------------------
## 讓元件不重複ajax
* 子元件每一次重新生成都會重跑一次ajax，若要避免該情況可使用keep-alive標籤包裹。
```html
<div id="app">
  <input type="checkbox" v-model="showAlert">
  <alert-component v-if="showAlert"></alert-component>
</div>
```
```js
//子元件
Vue.component('alert-component', {
  template:
  `
    <p>{{ userData.phone }}</p>
  `,
  data: function(){
    return{
      userData: '',
    }
  },
  created: async function (){
    try{
      const res = await axios.get('https://randomuser.me/api/');
      this.userData = res.data.results[0];
    }catch(error){
      console.error(error);
    }
  }
});

//父層
const app = new Vue({
  el:'#app',
  data:{
    showAlert: true
  },
});
```
調整過後：
```html
<div id="app">
  <input type="checkbox" v-model="showAlert">
  <keep-alive>
    <alert-component v-if="showAlert"></alert-component>
  </keep-alive>
</div>
```