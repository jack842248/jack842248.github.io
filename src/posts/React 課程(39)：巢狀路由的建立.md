---
title: React 課程(39)：巢狀路由的建立
date: 2026-07-09
tags: ['React']
cover: 'img-cover-react.png'
---

1. 建立相簿頁面 "Album" 以及 子頁面 "Photo"

---

2. 在 Navbar 加上對應連結

```js
import Navbar from './components/Navbar';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Album from './pages/Album';

function App() {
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
                    <Route
                        path="/album"
                        element={<Album />}
                    />
                </Routes>
            </div>
        </div>
    );
}

export default App;
```

---

3. 在 album 拆分子連結 和呈現區塊

- 引入 react-router-dom 的 Outlet ， 會負責呈現子路徑的內容

```js
import { Outlet } from 'react-router-dom';

const Album = () => {
    return (
        <div className="row">
            <div className="col-3">
                {/* 連結選單 */}
                <ul className="list-group">
                    <li className="list-group-item">An item</li>
                    <li className="list-group-item">A second item</li>
                    <li className="list-group-item">A third item</li>
                    <li className="list-group-item">A fourth item</li>
                    <li className="list-group-item">And a fifth one</li>
                </ul>
            </div>
            <div className="col-8">
                {/* 子連結呈現內容 */}
                <Outlet></Outlet>
            </div>
        </div>
    );
};

export default Album;
```

4. 回到 App.js 在 Album 的 Route 標籤底下 再包裹子組件。

- 注意：如果是 "預設" 的子頁面，就不必寫 path 直接寫在標籤上寫 index 即可。

```js
import Navbar from './components/Navbar';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Album from './pages/Album';
import Photo from './pages/Photo';

function App() {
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
                    <Route
                        path="/album"
                        element={<Album />}>
                        <Route
                            index
                            element={<Photo />}></Route>
                    </Route>
                </Routes>
            </div>
        </div>
    );
}

export default App;
```
