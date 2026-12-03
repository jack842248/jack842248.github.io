---
title: Vue2課程(27)：登入並儲存token
date: 2021-06-27
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
## localstorage
* 在登入的同時，將取得的token存到localstorage，然後在後台管理產品頁面時，再次將token帶進header取回產品資料。
```js
//Login.vue
export default {
    data: function(){
        return{
            user:{
                username: '',
                password: ''
            }
        }
    },
    methods:{
        signin: function(){
            const api = `${process.env.API_URL}/admin/signin`
            this.$http.post(api,this.user)
                .then((res)=>{
                    if(res.data.success){
                        localStorage.setItem('api_token',res.data.token )
                        this.$router.replace('/admin/products')
                    }
                })
        }
    }
};
```
```js
//Products.vue
export default{
    data: function(){
        return{
            products: []
        }
    },
    methods:{
        getProducts: function(){
            const api = `${process.env.API_URL}/api/${process.env.CUSTOM_PATH}/admin/products/all`;
            const token = localStorage.getItem("api_token")
            this.$http.get(api,{
                headers: {
                    Authorization: token
                }
            })
            .then((res)=>{
                this.products = res.data.products 
            })
        }
    },
    created(){
        this.getProducts();
    }
}
```

-----------------------------------------------
## cookie
```js
//Login.vue
export default {
    data: function () {
        return {
            user: {
                username: "",
                password: "",
            },
        };
    },
    methods: {
        signin: function () {
            const api = `${process.env.API_URL}/admin/signin`;
            this.$http.post(api, this.user).then((res) => {
                if (res.data.success) {
                    //把token儲存在cookie，hexToken是自定義名稱，expires是有效日期
                    document.cookie = `hexToken=${res.data.token}; expires=${new Date(res.data.expired)}`
                    this.$router.replace("/admin/products");
                }else{
                    alert('登入失敗')
                }
            });
        },
    },
};
```
```js
//main.js
router.beforeEach((to,from,next)=>{
  const token = document.cookie.replace(/(?:(?:^|.*;\s*)hexToken\s*\=\s*([^;]*).*$)|^.*$/,"$1",);
  //每次切頁都確保 axios 有帶 token
  axios.defaults.headers.common.Authorization = token;
  if(to.meta.requiresAuth){
    const api = `${process.env.API_URL}/api/user/check`
    axios.post(api)
      .then((res)=>{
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