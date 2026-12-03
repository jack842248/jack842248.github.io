---
title: Vue2課程(13)：slot元件插槽
date: 2021-06-13
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
## 卡片元件＋不具名slot
* 若外層有template想直接傳給子元件，就可以把template直接寫在元件內，子元件使用<slot>標籤接收。
* 若<slot>標籤內已有內容，則是預設內容。
```html
<div id="app">
  <card-component>
    <p>這是父層傳給子元件的卡片內容</p>
  </card-component>
</div>
```
```js
Vue.component('card-component', {
  template:`
  <div class="card">
    <div class="card-header">卡片標題</div>
    <div class="card-body">
      <slot></slot> 
    </div>
    <div class="card-footer">卡片底部</div>
  </div>
  `
});

const app = new Vue({
  el: '#app',
})
```

-----------------------------------------------
## 卡片元件＋具名slot
* 新增[name]屬性[自訂值]，對應[slot]屬性[自訂值]。
* 在slot增加name屬性，傳入的template用slot屬性取對應。
```html
<div id="app">
  <card-component>
    <template slot="title">卡片標題</template>
    <p>這是父層傳給子元件的卡片內容</p>
  </card-component>
</div>
```
```js
Vue.component('card-component', {
  template:`
  <div class="card">
    <div class="card-header">
      <slot name="title"></slot>
    </div>
    <div class="card-body">
      <slot></slot>
    </div>
    <div class="card-footer">
      卡片底部
    </div>
  </div>
  `
});

const app = new Vue({
  el: '#app',
})
```