---
title: Vue2課程(33)：axios攔截器
date: 2021-07-02
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
## 發送攔截器(統一發送token)
* 在src底下建立filters/currency.js
```js
//main.js
import Vue from 'vue'
import App from './App'
import axios from 'axios'
import VueAxios from 'vue-axios'

//axios request攔截器
axios.interceptors.request.use(
  config => {
    const token = document.cookie.replace(/(?:(?:^|.*;\s*)hexToken\s*\=\s*([^;]*).*$)|^.*$/, "$1");
    if (token) {
      //避免 headers 不存在的情況
      config.headers = config.headers || {};
      config.headers.Authorization = token;
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

new Vue({
  render: createElement => createElement(App),
}).$mount('#app')
```

-----------------------------------------------
```js
//main.js
import Vue from 'vue'
import App from './App'
import axios from 'axios'
import VueAxios from 'vue-axios'

//axios response攔截器
axios.interceptors.response.use(
  res => {
    return res;
  },
  error => {
    if (error.response && error.response.status === 401) {
      router.push('/login');
    }
    return Promise.reject(error);
  }
);

new Vue({
  render: createElement => createElement(App),
}).$mount('#app')
```
