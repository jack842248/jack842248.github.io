---
title: React 課程(38)：加入 Router
date: 2026-07-08
tags: ['React']
cover: 'img-cover-react.png'
---

1. 安裝套件

```bash
$ npm i react-router-dom
```

---

2. 從 react-router-dom 引入 BrowserRouter 套件

```js
//index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </React.StrictMode>,
);
```

---

3. 準備 page 元件

- 建立 Home 和 About 頁面元件。

---

4. 載入路由畫面

- 匯入Routes群組和Route頁面內容path為路徑，element為渲染的元件

```js
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';

const App = () => {
    return (
        <div className="App">
            <Navbar />
            <div className="container mt-3">
                <Routes>
                    <Route
                        path="/"
                        element={<Home />}
                    />
                    <Route
                        path="/about"
                        element={<About />}
                    />
                </Routes>
            </div>
        </div>
    );
};

export default App;
```

---

5. 載入路由畫面

- 在切換選單的部分，匯入Link，使用to屬性到達指定路徑。

```js
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-sm bg-body-tertiary">
            <div className="container-fluid">
                <Link
                    to="/"
                    className="navbar-brand">
                    Navbar
                </Link>
                <div
                    className="collapse navbar-collapse"
                    id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link
                                to="/"
                                className="nav-link active"
                                aria-current="page">
                                首頁
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link
                                to="/about"
                                className="nav-link"
                                aria-current="page">
                                關於我
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
```
