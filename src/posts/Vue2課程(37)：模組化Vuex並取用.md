---
title: Vue2課程(37)：模組化Vuex並取用
date: 2021-08-03
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
* 將vuex寫在store/modules/frontend.js。
```js
import axios from 'axios'

export default {
    //開啟命名空間，讓這裡的vuex的呼叫方式不跟其他vuex衝突
    namespaced: true,
    state: {
        products: [],
    },
    actions:{
        //取得商品資料
        async getProducts(context) {
            //{ root: true } 是 「從最外層開始尋找這個 Action 或 Mutation」
            context.dispatch('setLoading', true, { root: true });
            const api = `${process.env.API_URL}/v2/api/${process.env.CUSTOM_PATH}/products/all`;
            try {
                const res = await axios.get(api);
                if (res.data.success) {
                    // 進行mutations
                    context.commit('PRODUCTS', res.data.products);
                }else{
                    //立刻停止，並把這個錯誤物件丟出去
                    throw new Error(res.data.message);
                }
            } finally {
                context.dispatch('setLoading', false, { root: true });
            }
        },
    },
    mutations: {
        PRODUCTS(state, products){
            //將參數帶入state
            state.products = products;
        }
    },
    //讓元件可以取用該computed
    getters:{
        products(state){
            return state.products;
        }
    }
};
```

-----------------------------------------------
* 在元件取用。
```html
<template>
    <div>
        <div
            v-for="item in products"
            :key="item.id"
            class="col-6 col-md-3">
            <div class="card">
                <div
                    type="button"
                    class="card-img-top border-0 p-0">
                    <img class="img-fluid" :src="item.imageUrl" alt="">
                </div>
                <div class="card-body text-center">
                    <h3 class="card-title h6 text-nowrap">{{ item.title }}</h3>
                    <p class="card-text small">
                        <del>NT{{ item.origin_price | currency }}</del>
                        <strong class="text-main05">NT${{ item.price | currency }}</strong>
                    </p>
                    <button
                        type="button"
                        class="btn btn-main01">
                        加入購物車
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>
```
```js
import { mapGetters, mapActions } from 'vuex';

export default {
    methods:{
        ...mapActions('frontend',['getProducts']),
    },
    computed:{
        ...mapGetters('frontend',['products'])
    },
    created(){
        this.getProducts();
    }
}
```