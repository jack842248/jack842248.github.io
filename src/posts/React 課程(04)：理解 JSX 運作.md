---
title: React 課程(04)：理解 JSX 運作
date: 2026-06-04
tags: ["React"]
cover: "img-cover-react.png"
---
## JSX運作原理
* [Babel](https://babeljs.io/)會自動將React轉換JSX。
```js
const App = () => {
    return(
        <h1>React 我來了
            <small className="text-danger">{ new Date().toLocaleDateString() }</small>
        </h1>
    ) 
}
```
去掉Babel後：
```js
const App = () => {
    //標籤,className,文字內容,子元素
    return(
        React.createElement('h1',null,'React 我來了',
        React.createElement('small',{className:'text-danger'},new Date().toLocaleDateString()))
    )
}
```