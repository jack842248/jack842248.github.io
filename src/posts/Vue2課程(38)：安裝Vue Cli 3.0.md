---
title: Vue2課程(38)：安裝Vue Cli 3.0
date: 2021-08-04
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
## 安裝流程
* 安裝要求node.js版本必須要在9以上。
```bash
$ node -v
```

-----------------------------------------------
* 若以前安裝過vue cli2 必須先刪除舊版本套件。
```bash
$ npm uninstall -g vue-cli
```

-----------------------------------------------
* 安裝vue cli3版本。
```bash
$ npm install -g @vue/cli@3
```

-----------------------------------------------
* 檢查版本，若有3.0.0以上即可。
```bash
$ vue --version
```

-----------------------------------------------
* 創建專案。
```bash
$ vue create 專案名稱
```

-----------------------------------------------
* 手動選擇，後續選擇項目完成創建。
```bash
  Vue Store
  default
> Manually Select features
```

-----------------------------------------------
* 主要webpack設定檔路徑。
```bash
/node_modules/@vue/cli-service/webpack.config.js
```

-----------------------------------------------
## 設置環境變數
* 手動建立.env檔
```bash
VUE_APP_API = '123'
```

-----------------------------------------------
* 元件使用方法：
```js
export default {
  created () {
    console.log(process.env.VUE_APP_API); //123
  }
}
```

-----------------------------------------------
## 設置自定義環境變數
* 手動建立.env.demo檔。
* 「.env.development」這個是預設「測試環境」名稱。
* 「.env.production」這個是預設「正式環境」名稱。
```bash
VUE_APP_API = '456'
```

-----------------------------------------------
* 到package.json：新增一行，在後方加上「--mode demo」
```json
"scripts": {
    "dev": "vue-cli-service serve", //.env.development
    "build": "vue-cli-service build", //.env.production
    "demo": "vue-cli-service serve --mode demo",
    "lint": "vue-cli-service lint"
},
```

-----------------------------------------------
* 元件使用方法：
```js
export default {
  created () {
    console.log(process.env.VUE_APP_API); //456
  }
}
```

-----------------------------------------------
## 啟用GUI介面
* 在終端機輸入指令(記得切換node版本)。
```bash
$ vue ui
```
