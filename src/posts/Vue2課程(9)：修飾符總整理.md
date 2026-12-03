---
title: Vue2課程(9)：修飾符總整理
date: 2021-06-09
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
## 表單修飾符
|修飾符|說明|
|---|---|
|.lazy|離開輸入框時，才會顯示綁定的文字|
|.number|能讓輸入框的數字轉換成Number型別|
|.trim|能讓輸入的文字與預設文字中間無空白|

-----------------------------------------------
* 使用事件修飾符lazy，在輸入當下不會即時顯示變化，除非離開焦點時。
```html
<div id="app">
  <input type="text" v-model.lazy="apple">
  {{apple}}
</div>
```
```js
const app = new Vue({
  el: '#app',
  data:{
    apple: '蘋果'
  }
});
```

-----------------------------------------------
* 使用事件修飾符number，可以讓原本輸入框的值變成number型別。
```html
<div id="app">
  <input type="text" v-model.number="price">
  {{ typeof(price) }}{{ price }}
</div>
```
```js
const app = new Vue({
  el: '#app',
  data:{
    price: 20
  }
});
```

-----------------------------------------------
* 使用事件修飾符trim，可以自動去除頭尾空白字元
```html
<div id="app">
  <input type="text" v-model.trim="price">
  {{ apple }}
</div>
```
```js
const app = new Vue({
  el: '#app',
  data:{
    apple: ' 青森蘋果  '
  }
});
```

-----------------------------------------------
## 事件修飾符

|修飾符|說明|如同|
|---|---|---|
|無使用|先觸發自己，再觸發外層|
|.capture|先觸發外層，再觸發自己|
|.stop|只觸發自己|event.stopPropagation()|
|.self|只觸發自己|
|.once|只觸發一次|
|.prevent|取消預設事件|event.preventDefault()|

-----------------------------------------------
* 正常情況：點擊蘋果時先觸發自己在觸發外層。
```html
<div id="app">
  <ul @click="showAlert('外層')">
    <li @click="showAlert('蘋果')">蘋果</li>
  </ul>
</div>
```
```js
const app = new Vue({
  el: '#app',
  methods: {
    showAlert: function(name){
      alert("你成功觸發了"+name);
    }
  }
});
```

-----------------------------------------------
* 當外層使用capture時：點擊蘋果時先觸發外層在觸發自己。
```html
<div id="app">
  <ul @click.capture="showAlert('外層')">
    <li @click.capture="showAlert('蘋果')">蘋果</li>
  </ul>
</div>
```
```js
const app = new Vue({
  el: '#app',
  methods: {
    showAlert: function(name){
      alert("你成功觸發了"+name);
    }
  }
});
```

-----------------------------------------------
* 當使用stop時：點擊蘋果可以阻止事件冒泡。
```html
<div id="app">
  <ul @click.stop="showAlert('外層')">
    <li @click.stop="showAlert('蘋果')">蘋果</li>
  </ul>
</div>
```
```js
const app = new Vue({
  el: '#app',
  methods: {
    showAlert: function(name){
      alert("你成功觸發了"+name);
    }
  }
});
```

-----------------------------------------------
* 當使用self時：可個別獨立事件。
```html
<div id="app">
  <ul @click.self="showAlert('外層')">
    <li @click.self="showAlert('蘋果')">蘋果</li>
  </ul>
</div>
```
```js
const app = new Vue({
  el: '#app',
  methods: {
    showAlert: function(name){
      alert("你成功觸發了"+name);
    }
  }
});
```

-----------------------------------------------
* 當使用once時：事件只能觸發一次。
```html
<div id="app">
  <ul @click.once="showAlert('外層')">
    <li @click.once="showAlert('蘋果')">蘋果</li>
  </ul>
</div>
```
```js
const app = new Vue({
  el: '#app',
  methods: {
    showAlert: function(name){
      alert("你成功觸發了"+name);
    }
  }
});
```

-----------------------------------------------
## 按鍵修飾符

|keycode|.13|.9|.8/.46|.27|.32|.38|.40|.37|.39|
|---|---|---|---|---|---|---|---|---|---|
|按鍵碼|.enter|.tab|.delete|.esc|.space|.up|.down|.left|.right|

|keycode|||||
|---|---|---|---|---|
|系統鍵|.ctrl|.alt|.shift|.meta(window是:Win鍵(⊞)、Mac是command鍵(⌘))|

```html
<div id="app">
  <input type="text" placeholder="按下enter觸發" @keyup.13="showAlert">
  <input type="text" placeholder="按下空白鍵觸發" @keyup.space="showAlert">
  <input type="text" placeholder="按下shift+enter觸發" @keyup.shift.enter="showAlert">
</div>
```
```js
const app = new Vue({
  el: '#app',
  methods: {
    showAlert: function(){
      alert("你成功觸發了");
    }
  }
});
```

-----------------------------------------------
## 滑鼠修飾符
|修飾符|說明|
|---|---|
|.left|點擊滑鼠左鍵觸發|
|.right|點擊滑鼠右鍵觸發|
|.middle|點擊滑鼠中鍵(滾輪)觸發|

```html
<div id="app">
  <a href="#" @click.left="showAlert">用滑鼠左鍵點我</a>
  <a href="#" @click.right="showAlert">用滑鼠右鍵點我</a>
  <a href="#" @click.middle="showAlert">用滑鼠中鍵點我</a>
</div>
```
```js
const app = new Vue({
  el: '#app',
  methods: {
    showAlert: function(){
      alert("你成功觸發了");
    }
  }
});
```