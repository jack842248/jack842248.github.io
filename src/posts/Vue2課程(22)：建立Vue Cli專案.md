---
title: Vue2課程(22)：建立Vue Cli專案
date: 2021-06-22
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
## 安裝 Vue Cli 指令

|指令|說明|
|---|---|
|$ npm i -g vue-cli|全域安裝VueCLI|
|$ vue list|檢視VueCli可用版型|
|$ vue init{{模板名稱}}{{資料夾名稱}}|建立Vue專案|
|$ npm install|安裝專案依賴|
|$ npm run dev|運行Vue+Webpack開發環境|
|$ npm run build|編譯Production版本|

-----------------------------------------------
## Vue Cli 專案結構總整理

|位置|說明|
|---|---|
|static/|完全不會被webpack處理（不經loader、不壓縮、不加hash）|
|src/|主要程式碼|
|src/components|可重用元件|
|src/views|頁面級元件(搭配router使用)|
|src/router|VueRouter設定(路由管理)|
|src/store|Vuex(狀態管理中心)|
|src/assets|會被webpack處理的靜態資源(圖片、scss、字體)|
|src/api|API請求集中管理|
|src/utils|工具函式(例如debounce、format)|
|src/directives|自訂指令|
|main.js|進入點(entry)|
|App.vue|最外層root component|
|index.html|HTML模板(webpack會注入bundle)|

-----------------------------------------------
## Webpack 設定（build / config）
* build/webpack.base.conf.js

|位置|說明|
|---|---|
|build/webpack.base.conf.js|webpack基本設定|
|entry|進入點(通常是main.js)|
|output|打包輸出位置(dist)|
|resolve.extensions|可省略副檔名(.js、.vue)|
|resolve.alias|路徑縮寫(例如@→src)|
|module.rules|loader規則(vue-loader、babel-loader)|

-----------------------------------------------
## 環境設定（config）
* config/

|位置|說明|
|---|---|
|config/dev.env.js|開發環境變數|
|config/prod.env.js|正式環境變數|
|config/index.js|專案設定中心(port、proxy、build 設定)|

-----------------------------------------------
## 安裝Bootstrap
* 因為vue cli版本過舊：

|項目|版本限制|
|---|---|
|VueCLI|2.x|
|webpack|**3.x**|
|webpack-dev-server|**2.x**|
|node-sass|**4.x**|
|sass-loader|**7.x**|
|Node.js|⚠️**10~14（建議12/14）**|

-----------------------------------------------
* 安裝指令和相關套件
```bash
$ npm i bootstrap node-sass@4 sass-loader@7
```

-----------------------------------------------
* 手動在assets底下建立all.scss，
* ~是Webpack特有的語法，意思是「從 node_modules 開始找」。
```scss
@import "~bootstrap/scss/functions";

//從node_modules/bootstrap底下複製過來的
@import "_variables.scss";

@import "~bootstrap/scss/variables";
@import "~bootstrap/scss/maps";
@import "~bootstrap/scss/mixins";

@import "~bootstrap/scss/root";
@import "~bootstrap/scss/reboot";
@import "~bootstrap/scss/type";
@import "~bootstrap/scss/images";
@import "~bootstrap/scss/containers";
@import "~bootstrap/scss/grid";
```

-----------------------------------------------
* 在app.vue引入，
```vue
<style lang="scss">
@import "./assets/all.scss";
</style>

```

-----------------------------------------------
## 安裝vue-axios
* 安裝指令
```bash
$ npm i --save axios vue-axios
```

-----------------------------------------------
* 在main.sj引入
```js
import Vue from 'vue'
import App from './App'
import axios from 'axios' //主要 AJAX 套件
import VueAxios from 'vue-axios' // 將它轉為 Vue 的套件

Vue.use(VueAxios,axios)
Vue.config.productionTip = false

/* eslint-disable no-new */
new Vue({
  el: '#app',
  components: { App },
  template: '<App/>'
})
```

-----------------------------------------------
* 在app.vue上測試：
```js
export default {
  name: 'App',
  created(){
    this.$http.get('https://randomuser.me/api/')
    .then((res)=>{
      console.log(res)
    })
  }
}
```