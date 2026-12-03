---
title: Vue2課程(25)：設置router安全守衛
date: 2021-06-25
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
## 設置驗證守衛
* 在需要驗證的頁面上加上meta參數。
```js
//router/index.js
import Vue from 'vue';
import VueRouter from 'vue-router';

Vue.use(VueRouter);

export default new VueRouter({
    mode: 'history',
    linkActiveClass: 'active',
    routes: [
        {
            name: '首頁', 
            path: '/',
            component: ()=> import('@/components/HelloWorld.vue'),
            meta:{
                //是否需要驗證
                requiresAuth: true;
            }
        },
    ]
})
```
* router.beforeEach
    * to 正要去哪
    * from 從哪裡來
    * next 要不要放行
```js
//main.js
router.beforeEach((to,from,next)=>{
    //先驗證該頁面使否需要token
    if(to.meta.requiresAuth){
        const api = `${process.env.API_URL}/api/user/check`
        axios.post(api)
            .then((res)=>{
                //如果驗證token還有效就放行
                if(res.data.success){
                    next()
                }else{
                    next('/login')
                }
            })
    }else{
        next();
    }
})
```

-----------------------------------------------
## 進階：如果router有子層(都需要驗證)
* 此做法可只在父層上加上meta:{requiresAuth: true}，子能也能套用。
```js
//router/index.js
import Vue from 'vue';
import VueRouter from 'vue-router';
import axios from 'axios';

Vue.use(VueRouter);

const router = new VueRouter({
    mode: 'history',
    linkActiveClass: 'active',
    routes: [
        {
            name: '登入', 
            path: '/login',
            component: ()=> import('@/views/Login.vue'),
        },
        {
            name: 'Dashboard', 
            path: '/admin',
            component: ()=> import('@/views/Dashboard.vue'),
            //這裡套用子層也套用
            meta:{
                requiresAuth: true
            },
            children:[
                {
                    name: 'Products', 
                    path: 'products',
                    component: ()=> import('@/views/Products.vue'),
                }
            ]
        }
    ]
});

router.beforeEach( async (to,from,next) => {
    //去查找每一層是否有需要驗證，如果有救回傳true
    if(to.matched.some((item)=>{return item.meta.requiresAuth})){
        //開始驗證有無token
        const token = document.cookie.replace(/(?:(?:^|.*;\s*)hexToken\s*\=\s*([^;]*).*$)|^.*$/, "$1");
        if(!token){
            return next('/login');
        }
        try {
            axios.defaults.headers.common.Authorization = token;
            //發送驗證api
            const api = `${process.env.API_URL}/api/user/check`;
            const res = await axios.post(api);
            if(res.data.success){
                next();
            }else{
                next('/login');
            }
        } catch (error) {
            next('/login');
        }
    //該頁面不需驗證就直接放行
    }else{
        next();
    }
})

export default router;
```
