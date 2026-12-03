---
title: Vue2課程(24)：自訂env環境變數
date: 2021-06-24
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
## 自訂env環境變數
* 在config/dev.env.js檔設置api路徑，記得需要用雙引號包起來。
```js
'use strict'
const merge = require('webpack-merge')
const prodEnv = require('./prod.env')

module.exports = merge(prodEnv, {
  NODE_ENV: '"development"',
  API_URL: '"api路徑"',
  CUSTOM_PATH: '"自訂api路徑"'
})
```
```js
//app.vue
export default {
    name: "App",
    created() {
        const api = `${process.env.API_URL}/api/${process.env.CUSTOM_PATH}/products`
        this.$http.get(api)
            .then((res)=>{
                console.log(res);
            })
    },
};
```
