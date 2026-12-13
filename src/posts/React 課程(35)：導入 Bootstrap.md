---
title: React 課程(35)：導入 Bootstrap
date: 2026-07-05
tags: ["React"]
cover: "img-cover-react.png"
---
## 安裝Sass和Bootstrap套件
```bash
npm i sass bootstrap
```

-----------------------------------------------
* 在assets新增all.sass檔案
```text
my-app/
├── node_modules/
├── public/
├── src/
│   ├── assets/
│   │   ├── all.scss
│   │   ├── App.css
│   │   ├── index.css
│   │   └── logo.svg
│   └── components/
│       └── Input.js
├── package-lock.json
├── package.json
└── README.md
```

-----------------------------------------------
* 將node_modules/bootstrap/scss/variables.scss複製一份到assets
```text
my-app/
├── node_modules/
├── public/
├── src/
│   ├── assets/
│   │   ├── all.scss
│   │   ├── _variables.scss
│   │   ├── App.css
│   │   ├── index.css
│   │   └── logo.svg
│   └── components/
│       └── Input.js
├── package-lock.json
├── package.json
└── README.md
```

-----------------------------------------------
* 引入Bootstrap(因CRA專案整合關係，可刪除../node_modules)
```scss
@import "bootstrap/scss/functions";

@import "./variables";

@import "bootstrap/scss/bootstrap";
```