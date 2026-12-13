---
title: React 課程(34)：載入 Axios 套件
date: 2026-07-04
tags: ["React"]
cover: "img-cover-react.png"
---
## 安裝Axios套件
```bash
npm i axios
```

-----------------------------------------------
* 在專案中import Axios
* 並且使用useEffect方法包覆
```js
//App.js
import { useState, useEffect } from 'react';
import axios from 'axios';

import Input from './components/Input.js';

function App() {

    const [text, setText] = useState("");

    const onChangeHandler = (e) => {
        setText(e.target.value);
    }

    useEffect(()=>{
      (async()=>{
        const res = await axios.get('https://randomuser.me/api/');
        console.log(res);
      })()
    },[])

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

-----------------------------------------------
## 影響非同步執行兩次原因
* React.StrictMode 是 React 官方設計的安全機制，在開發環境下才會發生。
* 為確保元件重複建立、銷毀、重新建立，高頻變動下不會出錯，而刻意設計的模式。
```js
//index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
```