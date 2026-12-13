---
title: React 課程(36)：設置環境變數
date: 2026-07-06
tags: ["React"]
cover: "img-cover-react.png"
---
## 設置環境變數
* 執行 npm run start 會跑以下檔案。
```bash
.env
.env.development
.env.local
.env.development.local
```
* 執行 npm run build 會跑以下檔案。
```bash
.env
.env.production
.env.local
.env.production.local
```

-----------------------------------------------
* 在.env裡設置環境變數
```js
REACT_APP_PATH=https://randomuser.me/api/
```

-----------------------------------------------
* 取用環境變數範例
```js
useEffect(()=>{
    (async()=>{
        const apiUrl = process.env.REACT_APP_PATH;
        const res = await axios.get(apiUrl);
        console.log(res);
    })()
},[])
```

-----------------------------------------------
## 獨立開發主機的環數變數設置
* 建立.env.development.local
```js
REACT_APP_PATH=http://192.168.0.124:8080
```
* 建立.env.production
```js
REACT_APP_PATH=/
```
```js
const API_BASE = REACT_APP_PATH;
```

-----------------------------------------------
## 版控設置
* .gitignore 若有以下內容，.local檔結尾的檔案就不會被推進版控
```bash
.env.local
.env.*.local
```

-----------------------------------------------
## 部署至GitHub pages
1. 在 GitHub 建立repo "react-cra"

2. 將 clone 指令貼到 VS Code 專案的終端機
```bash
git remote add origin https://github.com/jack842248/react-cra.git
git branch -M main
git push -u origin main
```

3. 安裝npm i --save gh-pages

4. 在package.json 新增"homepage"首頁路徑
```json
"homepage": "https://jack842248.github.io/react-cra"
```

5. 在package.json 新增"deploy"方法
```json
"scripts":{
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
}
```

6. 執行 npm run deploy 

7. 回到 GitHub 進入 "setting" 的 "pages" 查看部署網址