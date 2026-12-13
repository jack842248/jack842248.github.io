---
title: Webpack基本環境建置並渲染出畫面
date: 2024-05-01
tags: ["Webpack"]
cover: 'img-cover-webpack.png'
---
## Webpack5 初步環境建置
### 1.安裝node.js
1. `node.js`版本建議要18以上(可以使用nvm版本控制)
* 查看已安裝的`node.js`版本
```bash
$ nvm ls
```

* 查看`node.js`有哪些LTS版本(較穩定)
```bash
$ nvm ls-remote --lts
```

* 安裝`node.js`版本18.20.4
```bash
$ nvm i 18.20.4
```

* 使用`node.js`版本18.20.4
```bash
$ nvm use 18.20.4
```

-----------------------------------------------
### 2.手動建立資料夾
1. 快速建立`package.json`，輸入：
```bash
$ npm init -y
```

2. 安裝`webpack`基本套件：
    * `webpack`是主要核心
    * `webpack-cli`是webpack工具包
    * `webpack-dev-server`是執行環境工具
```bash
$ npm i webpack webpack-cli webpack-dev-server -D
```

3. 補充說明：`-D` 是 `--save-dev`的縮寫
    * 沒有加-D的套件會安裝在package.json的"dependencies"底下，表示生產環境和開發環境都會使用到，例：bootstrap。
    * 有加-D的套件會安裝在package.json的放在"devDependencies"底下，表示開發期間的工具和插件，在生產環境下不需要運行，例：webpack-cli。
```bash
you project
├─── node_modules/        
└─── package.json   
```

-----------------------------------------------
### 3.在package.json設置：
```json
{
  "scripts":{
      "start": "webpack --mode development", //開發模式
      "build": "webpack --mode production", //生產模式
      "dev": "webpack serve --mode development --open" //渲染模式＋自動打開瀏覽器
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "description": "",
  "devDependencies": {
    "webpack": "^5.95.0",
    "webpack-cli": "^5.1.4",
    "webpack-dev-server": "^5.1.0"
  }
}
```
`--mode development 是開發模式：編譯完成的程式碼不會壓縮檔案較大`

`--mode production 是生產模式：編譯完成的程式碼會自動壓縮檔案較小`

`webpack serve 利用暫存空間渲染畫面在伺服器`

-----------------------------------------------
### 4.手動建立檔案：
1. 建立`webpack.config.js`檔：
```js
const path = require('path');

module.exports = {
    entry: './src/js/main.js', //進入點
    output: {
        path: path.resolve(__dirname,'dist'), //設置輸出檔案位置(絕對路徑)
        filename: './js/main.js', //輸出檔案名稱
        clean: true, //是否自動刪除舊檔案
    }
}
```
`entry可用物件方式傳多一次設置多個進入點`

2. 在進入點位置手動新增`main.js`檔，然後在裡面寫：
```js
console.log('Hello World!!')
```

```markdown
you project
├─── node_modules/        
├─── src/
│     │
│     └─── js/ 
│           │
│           └── main.js
│ 
├─── package.json
└─── webpack.config.js   
```

-----------------------------------------------
### 5.執行專案：
1. 在終端機執行，就可以自動生成`dist`以及`js/main.js`檔：
```bash
$ npm run start
```
```markdown
you project
├─── dist/
│     │
│     └─── js/ 
│           │
│           └── main.js
│  
├─── node_modules/        
├─── src/
│     │
│     └─── js/ 
│           │
│           └── main.js
│ 
├─── package.json
└─── webpack.config.js   
```

-----------------------------------------------
### 6.建立index.html：
1. 安裝`html-webpack-plugin`：
```bash
$ npm i html-webpack-plugin -D
```
2. 在`src`資料夾底下新增`index.html`，並簡單就夠基本html樣板：
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    
</body>
</html>
```
3. 在`webpack.config.js`檔案新增：
```js
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin'); //引入套件

module.exports = {
    entry: './src/js/main.js',
    output: {
        path: path.resolve(__dirname,'dist'),
        filename: './js/main.js',
        clean: true,
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: 'src/index.html', //定義index.html路徑
        })
    ]
}
```
```markdown
you project
├─── dist/
│     │
│     └─── js/ 
│           │
│           └── main.js
│  
├─── node_modules/        
├─── src/
│     │
│     ├─── index.html 
│     │
│     └─── js/ 
│           │
│           └── main.js
│ 
├─── package.json
└─── webpack.config.js   
```

-----------------------------------------------
### 7.再次編譯最終成果：

1. 在終端機輸入：
```bash
$ npm run start
```

2. 接著再輸入：
```bash
$npm run dev
```

3. 最後就能看到資料夾結構如下：
```markdown
you project
├─── dist/
│     │
│     ├─── index.html 
│     │
│     └─── js/ 
│           │
│           └── main.js
│  
├─── node_modules/        
├─── src/
│     │
│     ├─── index.html 
│     │
│     └─── js/ 
│           │
│           └── main.js
│ 
├─── package.json
└─── webpack.config.js   
```