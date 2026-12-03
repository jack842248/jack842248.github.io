---
title: Vue2課程(35)：Vuex管理Loading
date: 2021-08-01
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
## 使用Vuex 3.6.2
* action並不會改變state的資料狀態。

|元件方法|---|Vuex|說明|
|---|---|---|---|
|data|←→|state|資料狀態|
|methods|←→|action|進行非同步的行為及取得資料|
|computed|←→|getter|資料呈現的方式|
|---|---|mutation|改變資料內容的方法|

-----------------------------------------------
* 安裝套件。
```bash
$ npm i vuex@3
```

-----------------------------------------------
* 在進入檔引入。
```js
//main.js
import Vuex from 'vuex'

Vue.use(Vuex)
```

-----------------------------------------------
* 手動新增src/store/index.js。
```js
//index.js
import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex);

export default new Vuex.Store({
    
});
```

-----------------------------------------------
* 再回到進入檔引入。
```js
//main.js
import Vuex from 'vuex'
import store from './store'

//引入loading效果和樣式
import Loading from 'vue-loading-overlay';
import 'vue-loading-overlay/dist/vue-loading.css';
Vue.component('Loading', Loading)

Vue.use(Vuex)
new Vue({
  store
}).$mount('#app')
```

-----------------------------------------------
## 開始管理loading
* 先觀看「Vue2課程(29)：製作loading效果」先把loading安裝好。
* 回到store/index.js
```js
//index.js
import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex);

export default new Vuex.Store({
    state: {
        //暫時先設true好觀察結果
        isLoading: true,
    },
});
```

-----------------------------------------------
* 接著先loading移至app.vue
```html
<div class="h-100">
    <loading
        :active.sync="isLoading"
        transition="fade">
    </loading>
    <router-view></router-view>
</div>
```
* context是一個「Vuex 操作工具箱」。

```js
export default new Vuex.Store({
    state: {
        isLoading: false,
    },
    actions:{
        setLoading(context, status){
            context.commit('LOADING', status);
            // context是一個「Vuex 操作工具箱」
            // context = {
            //   state,        // 讀 state
            //   commit,       // 呼叫 mutations
            //   dispatch,     // 呼叫 actions
            //   getters
            // }
        }
    },
    mutations: {
        LOADING(state, status){
            state.isLoading = status;
        }
    }
});
```

-----------------------------------------------
* 若要控制loading開關
```html
<a
    href="#"
    class="btn btn-main01"
    @click.prevent="addToCart">
    加入購物車
</a>
```
```js
export default {
    methods:{
        addToCart: function(){
            this.$store.dispatch('setLoading', true);
        }
    }
};
```

-----------------------------------------------
* 嚴謹模式打開，若有其他地方直接修改state狀態的話，會跳錯。
```js
export default new Vuex.Store({
    strict: true,
    state: {
        isLoading: false,
    },
    actions:{
        setLoading(context, status){
            context.commit('LOADING', status);
        }
    },
    mutations: {
        LOADING(state, status){
            state.isLoading = status;
        }
    }
});
```