---
title: Vue 元件的切換與插槽
date: 2021-06-09
tags: ["Vue2"]
cover: 'img-cover-vue2.png'
---
## 動態切換元件
* 使用 **v-if** 判斷。
```html
<div id="app">
  <button @click="a = 'apple'" :key="a">按鈕A</button>
  <button @click="a = 'banana'" :key="a">按鈕B</button>
  <hr>
  <div is="apple" v-if="a === 'apple'"></div>
  <div is="banana" v-if="a === 'banana'"></div>
</div>
<script type="text/x-template" id="apple">
  <p>蘋果</p>
</script>
<script type="text/x-template" id="banana">
  <p>香蕉</p>
</script>
```

```js
Vue.component("apple",{
  template: "#apple",
});

Vue.component("banana",{
  template: "#banana"
});

let app = new Vue({
  el: "#app",
  data:{
    a: "apple"
  }
});
```
* 使用 **:is** 判斷。
```html
<div id="app">
  <button @click="a = 'apple'" :key="a">按鈕A</button>
  <button @click="a = 'banana'" :key="a">按鈕B</button>
  <hr>
  <div :is="a"></div>
</div>
<script type="text/x-template" id="apple">
  <p>蘋果</p>
</script>
<script type="text/x-template" id="banana">
  <p>香蕉</p>
</script>
```

```js
Vue.component("apple",{
  template: "#apple",
});

Vue.component("banana",{
  template: "#banana"
});

let app = new Vue({
  el: "#app",
  data:{
    a: "apple"
  }
});
```

-----------------------------------------------
## 匿名插槽
* 使用\<slot>讓標籤內容能被替換。
```html
<div id="app">
  <list-com>
    <li>芭樂</li>
  </list-com>
</div>
<script type="text/x-template" id="list-com">
  <ul>
    <li>蘋果</li>
    <slot>香蕉</slot>
    <li>鳳梨</li>
  </ul>
</script>
```

```js
Vue.component("list-com",{
  template: "#list-com",
});

let app =new Vue({
  el: "#app"
});

// <-----結果----->
//．蘋果
//．芭樂
//．鳳梨
```
* 如果都使用\<slot>標籤內容都會被替換。
```html
<div id="app">
  <list-com>
    <li>芭樂</li>
  </list-com>
</div>
<script type="text/x-template" id="list-com">
  <ul>
    <slot>蘋果</slot>
    <slot>香蕉</slot>
    <slot>鳳梨</slot>
  </ul>
</script>
```

```js
Vue.component("list-com",{
  template: "#list-com",
});

let app =new Vue({
  el: "#app"
});

// <-----結果----->
//．芭樂
//．芭樂
//．芭樂
```

-----------------------------------------------
## 具名插槽
* 新增[name]屬性[自訂值]，對應[slot]屬性[自訂值]。
```html
<div id="app">
  <list-com>
    <li slot="a">芭樂</li>
  </list-com>
</div>
<script type="text/x-template" id="list-com">
  <ul>
    <slot>蘋果</slot>
    <slot name="a">香蕉</slot>
    <slot>鳳梨</slot>
  </ul>
</script>
```

```js
Vue.component("list-com",{
  template: "#list-com",
});

let app =new Vue({
  el: "#app"
});

// <-----結果----->
//．蘋果
//．芭樂
//．鳳梨
```
`若不想讓元件的標籤被取代，可以使用\<template>`