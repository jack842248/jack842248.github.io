---
title: Vue2課程(29)：製作loading效果
date: 2021-06-29
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
## vue-loading-overlay
* 安裝套件，使用v3版本對應vue2。
```bash
$ npm install vue-loading-overlay@3 
```

-----------------------------------------------
* 在main.js引入，並且全域註冊讓每個元件都能使用。
```js
//main.js
import Vue from 'vue'
import App from './App'

//引入loading效果和樣式
import Loading from 'vue-loading-overlay';
import 'vue-loading-overlay/dist/vue-loading.css';
//全域註冊loading
Vue.component('loading',Loading)

new Vue({
  router,
  render: createElement => createElement(App),
}).$mount('#app')
```

-----------------------------------------------
* 全域註冊後，元件就不用再components，可直接使用標籤。
* 是否顯示對應isLoading參數。
```html
<loading
    :active.sync="isLoading">
</loading>
```
```js
//Products.vue
export default {
    data: function () {
        return {
            isLoading: false,
            fullPage: true
        }
    }
}
```
