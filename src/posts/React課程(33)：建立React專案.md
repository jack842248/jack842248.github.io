---
title: React課程(33)：建立React專案
date: 2026-07-03
cover: "img-cover-react.png"
tags: ["React"]
---
## Create React App
* 簡稱「CRA」

-----------------------------------------------
* 建立react 
* create-react-app 專案名稱
```bash
npx create-react-app my-app
```

-----------------------------------------------
* 若遇到無法寫入問題
```bash
npm cache clean --force
```

-----------------------------------------------
* 接著可能會遇到清除暫存需要權限問題
```bash
sudo chown -R $(whoami) ~/.npm
```

-----------------------------------------------
* 運行專案
```bash
cd my-app
npm start
```

-----------------------------------------------
* 初始專案結構
```markdown
my-app
├─── node_modules/       //node工具包
├─── public/             //不會被編譯的靜態檔
├─── src/                //核心程式碼
├─── package-lock.json   
├─── package.json    
└─── README.md           //使用說明檔
```

-----------------------------------------------
* 改變專案結構
```markdown
my-app
├─── node_modules/        
├─── public
├─── src/
│     ├─── assets/
│     │     │
│     │     ├──── App.css
│     │     ├──── index.css
│     │     └──── logo.svg
│     ├─── components/
│     │     │
│     │     └──── Input.js
├─── package-lock.json   
├─── package.json    
└─── README.md           
```

-----------------------------------------------
## 建立簡單的Input元件
```js
//App.js
import { useState } from 'react';
import Input from './components/Input.js';

function App() {

    const [text, setText] = useState("");

    const onChangeHandler = (e) => {
        setText(e.target.value);
    }

    return (
        <div className="App">
            <Input
                value={text}
                onChangeHandler={onChangeHandler}
            />
            你輸入的是：{text}
        </div>
    );
}

export default App;
```
```js
//Input.js
const Input = ({value, onChangeHandler}) => {
    return (
        <input
            type="text"
            value={value}
            onChange={onChangeHandler}
        />
    );
}

export default Input; 
```
