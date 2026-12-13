---
title: React 課程(40)：傳送 Outlet 內容給子頁面
date: 2026-07-10
tags: ['React']
cover: 'img-cover-react.png'
---

1. 安裝 axios 套件

---

2. 取得 Unsplash 的 accessKey 並存在.env檔。

---

3. 透過 API 取得搜尋圖片資料。

- 此步驟只是簡單地把圖片 list id 填入到 nav list 呈現。

```js
import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import axios from 'axios';

//取得圖片API網址
const API = 'https://api.unsplash.com/search/photos';
//client_id
const accessKey = process.env.REACT_APP_UNSPLASH_ACCESS;

const Album = () => {
    // 將取得的圖片資料存取
    const [photoList, setPhotoList] = useState([]);
    // 取得圖片資料
    useEffect(() => {
        (async () => {
            const res = await axios.get(`${API}?client_id=${accessKey}&query=animal`);
            setPhotoList(res.data.results);
        })();
    }, []);

    return (
        <div className="row">
            <div className="col-3">
                {/* 連結選單 */}
                <ul className="list-group">
                    {photoList.map((item) => {
                        return (
                            <li
                                key={item.id}
                                className="list-group-item">
                                {item.id}
                            </li>
                        );
                    })}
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

---

3. 若要讓子頁面也能得到這個 list id，可利用 context 傳遞。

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
                <Outlet context={photoList}></Outlet>
            </div>
        </div>
    );
};

export default Album;
```

---

4. 在子頁面 引入 react-router-dom 的 useOutletContext 。

```js
import { useOutletContext } from 'react-router-dom';

const Photo = () => {
    const photoList = useOutletContext();
    return (
        <div>
            <ul>
                {photoList.map((item) => {
                    return <li key={item.id}>{item.id}</li>;
                })}
            </ul>
        </div>
    );
};

export default Photo;
```
