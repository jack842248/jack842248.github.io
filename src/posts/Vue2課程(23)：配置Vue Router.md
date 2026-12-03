---
title: Vue2課程(23)：配置Vue Router
date: 2021-06-23
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
## 配置Vue Router
* 需要安裝舊版的vue-router
```bash
$ npm i vue-router@3
```
-----------------------------------------------
## 製作切換頁面
* 手動在src底下建立router資料夾，並在裡面建立index.js檔案。
```js
//index.js
import Vue from 'vue';
import VueRouter from 'vue-router';

Vue.use(VueRouter);

export default new VueRouter({
  routes: [
    {
        name: '首頁', 
        path: '/index',
        component: ()=> import('@/components/HelloWorld.vue'),
    },
  ]
});
```
```js
//main.js
import Vue from 'vue'
import App from './App'

import axios from 'axios' //主要 AJAX 套件
import VueAxios from 'vue-axios' // 將它轉為 Vue 的套件
import router from './router';

Vue.use(VueAxios,axios)
Vue.config.productionTip = false

new Vue({
  el: '#app',
  components: { App },
  template: '<App/>',
  router,
})
```
```html
<div id="app">
    <router-link to="/index">首頁</router-link>
    <!-- 另一種寫法：使用name切換 -->
    <!-- <router-link :to="{ name: '首頁' }">首頁</router-link> -->

    <router-link to="/page">分頁</router-link>

    <router-view></router-view>
</div>
```

-----------------------------------------------
## 製作巢狀路由
* 在page頁下，在新增子頁面。
```html
<!-- page.vue -->
<div>
    <router-link to="/page/">卡片1</router-link>
    <router-link to="/page/child2">卡片2</router-link>
    <router-link to="/page/child3">卡片3</router-link>
    <div class="card" style="width: 18rem;">
        <router-view></router-view>
    </div>
</div>
```
```js
//router/index.js
import Vue from 'vue';
import VueRouter from 'vue-router';

Vue.use(VueRouter);

export default new VueRouter({
    routes: [
        {
            name: '首頁', 
            path: '/index',
            component: ()=> import('@/components/HelloWorld.vue'),
        },
        {
            name: '分頁',
            path: '/page',
            component: ()=> import('@/components/pages/page.vue'),
            children:[
                {
                    name: '卡片1', 
                    path: '',
                    component: ()=> import('@/components/pages/Child.vue'),
                },
                {
                    name: '卡片2', 
                    path: 'child2',
                    component: ()=> import('@/components/pages/Child2.vue'),
                },
                {
                    name: '卡片3', 
                    path: 'child3',
                    component: ()=> import('@/components/pages/Child3.vue'),
                },
            ]
        },
    ]
});
```

-----------------------------------------------
## 製作動態路由
* path: 'child3/:id'，這樣就屬於動態路由，child3後面必須要有id才能顯示。
```js
//router/index.js
import Vue from 'vue';
import VueRouter from 'vue-router';

Vue.use(VueRouter);

export default new VueRouter({
    routes: [
        {
            name: '首頁', 
            path: '/index',
            component: ()=> import('@/components/HelloWorld.vue'),
        },
        {
            name: '分頁',
            path: '/page',
            component: ()=> import('@/components/pages/page.vue'),
            children:[
                {
                    name: '卡片1', 
                    path: '',
                    component: ()=> import('@/components/pages/Child.vue'),
                },
                {
                    name: '卡片2', 
                    path: 'child2',
                    component: ()=> import('@/components/pages/Child2.vue'),
                },
                {
                    name: '卡片3', 
                    path: 'child3/:id',
                    component: ()=> import('@/components/pages/Child3.vue'),
                },
            ]
        },
    ]
});
```
```js
//page.vue
export default{
    data(){
        return{};
    },
    created(){
        //取得路由現在的id是多少
        console.log(this.$route.params.id);
    }
    
}
```

-----------------------------------------------
## 在同一個頁面使用兩個router-view
* 在page頁底下，又有另一個選單。
```html
<div id="app">
  <router-link to="/index">首頁</router-link>
  <router-link to="/page">分頁</router-link>
  <router-view name="menu"></router-view>
  <div class="container">
    <router-view></router-view>
  </div>
</div>
```
```html
<!-- menu.vue -->
<ul class="nav">
    <li class="nav-item">
        <router-link class="nav-link" to="/page/">卡片1</router-link>
    </li>
    <li class="nav-item">
        <router-link class="nav-link" to="/page/child2">卡片2</router-link>
    </li>
    <li class="nav-item">
        <router-link class="nav-link" to="/page/child3">卡片3</router-link>
    </li>
</ul>
```
```html
<!-- page.vue -->
<div>
    <div class="card" style="width: 18rem;">
        <router-view></router-view>
    </div>
</div>
```
```js
//router/index.js
import Vue from 'vue';
import VueRouter from 'vue-router';

Vue.use(VueRouter);

export default new VueRouter({
    routes: [
        {
            name: '首頁', 
            path: '/index',
            component: ()=> import('@/components/HelloWorld.vue'),
        },
        {
            path: '/page',
            components: {
                default: ()=> import('@/components/pages/page.vue'),
                menu: ()=> import('@/components/pages/menu.vue'),
            },
            children:[
                {
                    name: '卡片1', 
                    path: '',
                    component: ()=> import('@/components/pages/Child.vue'),
                },
                {
                    name: '卡片2', 
                    path: 'child2',
                    component: ()=> import('@/components/pages/Child2.vue'),
                },
                {
                    name: '卡片3', 
                    path: 'child3',
                    component: ()=> import('@/components/pages/Child3.vue'),
                },
            ]
        },
    ]
});
```

-----------------------------------------------
## 其他參數設定
```js
//router/index.js
export default new VueRouter({
    //取消路由上的#字號，但取消後必須搭配伺服器名稱才能佈版
    mode: 'history',
    //修改被點擊當前link的class名稱，預設是“router-link-active”
    linkActiveClass: 'active',
    routes: [
      ...
    ]
});
```

-----------------------------------------------
## 切換路由方法
```html
<ul class="nav">
    <li class="nav-item">
        <a href="#" class="nav-link" @click.prevent="pushPage">前往某一頁</a>
    </li>
    <li class="nav-item">
        <a href="#" class="nav-link" @click.prevent="goToPage">去某一頁</a>
    </li>
    <li class="nav-item">
        <a href="#" class="nav-link" @click.prevent="backPage">回上一頁</a>
    </li>
    <li class="nav-item">
        <a href="#" class="nav-link" @click.prevent="nextPage">前往下一頁</a>
    </li>
    <li class="nav-item">
        <a href="#" class="nav-link" @click.prevent="replacePage">取代歷史紀錄不能回上一頁</a>
    </li>
</ul>
```
```js
export default{
    data(){
        return{};
    },
    methods:{
        pushPage: function(){
            this.$router.push('/index')
        },
        goToPage: function(){
            this.$router.go(-1);
        },
        backPage: function(){
            this.$router.back();
        },
        nextPage: function(){
            this.$router.forward();
        },
        replacePage: function(){
            this.$router.replace('/index');
        }

    }
}
```

