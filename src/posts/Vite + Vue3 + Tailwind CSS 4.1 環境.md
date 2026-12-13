---
title: Vite + Vue3 + Tailwind CSS 4.1 環境
date: 2026-03-25
tags: ["Vue3"]
cover: "img-cover-vue3.png"
---
## 建立vite專案
1. 建立專案資料夾
### (補充步驟)確認npm版本：
```bash
$ npm -v
```
`查看npm目前使用版本`
```bash
$ nvm ls
```
`查看已安裝的npm版本清單`
```bash
$ nvm use 22
```
`使用npm版本22`
```bash
$ nvm alias default 22
```
`將npm版本22作為預設`

3. 安裝vite專案(最新版)
```bash
$ npm create vite@latest
```
4. 安裝node_modules
```bash
$ npm i
```
-----------------------------------------------
## 安裝Tailwind CSS
1. 在vite安裝`tailwindcss`
```bash
$ npm i tailwindcss @tailwindcss/vite
```
2. 引入Tailwind CSS到vite，在專案根目錄建立`vite.config.js`
```js
//vite.config.js

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss()
  ],
})
```
3. 在`style.css`寫上Tailwind CSS語法
```css
/* style.css */

@import "tailwindcss";
```
4. 在`main.js`進入點引入CSS檔
```js
// main.js

import './style.css'

import App from './App.vue'
const app = createApp(App)
app.mount('#app')
```
-----------------------------------------------
## 執行專案
要運行專案的指令，存放在`package.json`
```json
// package.json

"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview"
},
```
### 執行專案：
```bash
$ npm run dev
```
### 建立編譯檔：
```bash
$ npm run build
```
### 觀看專案：
```bash
$ npm run preview
```