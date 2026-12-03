---
title: Vue3 v-model雙向綁定
date: 2024-12-15
cover: "img-cover-vue3.png"
tags: ["Vue3"]
---
## 輸入框綁定
```html
<div id="app">
  <input type="text" v-model="inputValue">
</div>
```
```js
Vue.createApp({
  data(){
    return{
      inputValue: '蘋果'
    }
  }
}).mount("#app");
```

-----------------------------------------------
## checkbox綁定
```html
<div id="app">
  <input type="checkbox" v-model="checkAnswer">
</div>
```
```js
Vue.createApp({
  data(){
    return{
      checkAnswer: true
    }
  }
}).mount("#app");
```
-----------------------------------------------
## checkbox綁定
```html
<div id="app">
  <input type="checkbox" v-model="checkAnswer">
</div>
```
```js
Vue.createApp({
  data(){
    return{
      checkAnswer: true
    }
  }
}).mount("#app");
```
-----------------------------------------------
## checkbox單選 + 三元判斷式
```html
<div id="app">
  <input type="checkbox" v-model="checkAnswer">
  {{ checkAnswer ? '蘋果':'香蕉' }}
</div>
```
```js
Vue.createApp({
  data(){
    return{
      checkAnswer: true
    }
  }
}).mount("#app");
```

-----------------------------------------------
## checkbox單選 + true-value、false-value
```html
<div id="app">
  <p>{{ checkboxAnswer }}</p>
  <input id="isCheck"
  type="checkbox"
  v-model="checkboxAnswer"
  true-value="你勾選了"
  false-value="你沒有勾選">
  <label for="isCheck">是否要勾選</label>
</div>
```
```js
Vue.createApp({
  data(){
    return{
      checkboxAnswer: "你沒有勾選"
    }
  }
}).mount("#app");
```
-----------------------------------------------
## checkbox多選(回傳陣列)
如果要讓checkbox勾選就回傳陣列的話：
```html
<div id="app">
  <p>您選擇的是：{{ checkboxAnswer.join() }}</p>
  <input id="apple" type="checkbox" v-model="checkboxAnswer" value="蘋果">
  <label for="apple">蘋果</label>
  <br>
  <input id="banana" type="checkbox" v-model="checkboxAnswer" value="香蕉">
  <label for="banana">香蕉</label>
  <br>
  <input id="pineapple" type="checkbox" v-model="checkboxAnswer" value="鳳梨">
  <label for="pineapple">鳳梨</label>
  <br>
</div>
```
```js
Vue.createApp({
  data(){
    return{
      checkboxAnswer: []
    }
  }
}).mount("#app");
```
-----------------------------------------------
## radio單選
```html
<div id="app">
  <p>您選擇的是：{{ radioAnswer }}</p>
  <input id="apple" type="radio" v-model="radioAnswer" value="蘋果">
  <label for="apple">蘋果</label>
  <br>
  <input id="banana" type="radio" v-model="radioAnswer" value="香蕉">
  <label for="banana">香蕉</label>
  <br>
  <input id="pineapple" type="radio" v-model="radioAnswer" value="鳳梨">
  <label for="pineapple">鳳梨</label>
  <br>
</div>
```
```js
Vue.createApp({
  data(){
    return{
      radioAnswer: "蘋果"
    }
  }
}).mount("#app");
```

-----------------------------------------------
## select單選
```html
<div id="app">
  <p>您選擇的水果：{{ selectAnswer }}</p>
  <select v-model="selectAnswer">
    <option value="">請選擇水果</option>
    <option value="蘋果">蘋果apple</option>
    <option value="香蕉">香蕉banana</option>
    <option value="鳳梨">鳳梨pineapple</option>
  </select>
</div>
```
```js
Vue.createApp({
  data(){
    return{
      selectAnswer: ""
    }
  }
}).mount("#app");
```

-----------------------------------------------
## select多選
```html
<div id="app">
  <p>您選擇的水果：{{ selectAnswer.join() }}</p>
  <select v-model="selectAnswer" multiple>
    <option value="" disabled>請選擇水果</option>
    <option value="蘋果">蘋果apple</option>
    <option value="香蕉">香蕉banana</option>
    <option value="鳳梨">鳳梨pineapple</option>
  </select>
</div>
```
```js
Vue.createApp({
  data(){
    return{
      selectAnswer: []
    }
  }
}).mount("#app");
```