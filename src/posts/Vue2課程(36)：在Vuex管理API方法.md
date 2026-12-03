---
title: Vue2課程(36)：Vuex管理API方法
date: 2021-08-02
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
* 將api方法寫在store/index.js。
```js
import Vue from 'vue'
import Vuex from 'vuex'
import axios from 'axios'

Vue.use(Vuex);

export default new Vuex.Store({
    //嚴格模式
    strict: true,
    state: {
        isLoading: false,
        products: [],
    },
    actions:{
        //控制loading
        setLoading(context, status){
            context.commit('LOADING', status);
        },
        async getProducts(context) {
            context.dispatch('setLoading', true);
            const api = `${process.env.API_URL}/v2/api/${process.env.CUSTOM_PATH}/products/all`;
            try {
                const res = await axios.get(api);
                if (res.data.success) {
                    //將取得的資料傳給mutations
                    context.commit('PRODUCTS', res.data.products);
                }else{
                    //若錯誤了就把錯誤拋出去
                    throw new Error(res.data.message);
                }
            } finally {
                context.dispatch('setLoading', false);
            }
        },
    },
    mutations: {
        LOADING(state, status){
            state.isLoading = status;
        },
        PRODUCTS(state, products){
            state.products = products;
        }
    }
});
```

-----------------------------------------------
* 在觸發元件。
```html
<div
    v-for="item in products"
    :key="item.id"
    class="col-6 col-md-3">
    <div class="card">
        <router-link
            to="/"
            class="card-img-top">
            <img class="img-fluid" :src="item.imageUrl" alt="">
        </router-link>
        <div class="card-body text-center">
            <h3 class="card-title h6">{{ item.title }}</h3>
            <p class="card-text small">
                <del>NT{{ item.origin_price }}</del>
                <strong class="text-main05">NT${{ item.price }}</strong>
            </p>
        </div>
    </div>
</div>
```
```js
export default {
    methods:{
        getProducts: function () {
            this.$store.dispatch('getProducts');
        },
    },
    computed:{
        products: function(){
            //這裡可以再將state的資料拿出來篩選再顯示
            return this.$store.state.products.filter(item=> item.category == '耳環');
        }
    },
    created(){
        this.getProducts();
    }
}
```

-----------------------------------------------
* 若元件傳兩個參數以上，使用payload傳遞(以物件形式)。
```js
//Navbar.vue
export default {
    methods:{
        async removeCart(id){
            const res = await this.$store.dispatch('removeCart',id);
            if(res.data.success){
                //若刪除成功就重新取得購物車資料
                this.$store.dispatch('getCarts');
            }
        },
    }
}
```
```js
//store/index.js
import Vue from 'vue'
import Vuex from 'vuex'
import axios from 'axios'

Vue.use(Vuex);

export default new Vuex.Store({
    strict: true,
    state: {
        isLoading: false,
        carts: {},
    },
    actions:{
        //取得購物車資料
        async getCarts(context){
            context.dispatch('setLoading', true);
            const api = `${process.env.API_URL}/v2/api/${process.env.CUSTOM_PATH}/cart`;
            try {
                const res = await axios.get(api);
                if(res.data.success){
                    context.commit('CARTS', res.data.data);
                }else{
                    throw new Error(res.data.message);
                }
            } finally {
                context.dispatch('setLoading', false);
            }
        },
        //刪除購物車
        async removeCart(context,payload){
            context.dispatch('setLoading', true);
            const api = `${process.env.API_URL}/v2/api/${process.env.CUSTOM_PATH}/cart/${payload.id}`;
            try {
                const res = await axios.delete(api);
                return res
            } finally {
                context.dispatch('setLoading', false);
            }
        },
    },
    mutations: {
        LOADING(state, status){
            state.isLoading = status;
        },
        CARTS(state, carts){
            state.carts = carts;
        },
    }
});
```