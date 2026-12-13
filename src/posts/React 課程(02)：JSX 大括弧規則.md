---
title: React 課程(02)：JSX 大括弧規則
date: 2026-06-02
tags: ["React"]
cover: "img-cover-react.png"
---
## JSX大括弧撰寫規則
* 只能寫「運算式」，不能寫「陳述式」。
```js
const App = () => {
    const apple = {
        name: '蘋果'
    }
    return (
        <div>
            { 
                // 錯誤：不能在 JSX 的花括號內寫 if 區塊
                if (apple.name) {
                    apple.name
                } 
            }
        </div>
    )
}
```
正確寫法：
```js
const App = () => {
    const apple = {
        name: '蘋果'
    }
    return (
        <div>{apple.name}</div>
    )
}
```

-----------------------------------------------
## 不能直接呈現物件
```js
const App = () => {
    const apple = {
        name: '蘋果'
    }
    return(
        <div>{ apple }</div>
    ) 
}
```
可以將物件轉成字串:
```js
const App = () => {
    const apple = {
        name: '蘋果'
    }
    return(
      <div>{ JSON.stringify(apple) }</div>
    ) 
}
```

-----------------------------------------------
## 不能直接呈現布林值
```js
const App = () => {
    return(
        <div>{ true }</div>
    ) 
}
```
可以利用三元運算子:
```js
const App = () => {
    return(
        <div>{ true ? 'true':'false' }</div>
    )
}
```

-----------------------------------------------
## 陣列會直接呈現
* 畫面會直接出現「123」
```js
const App = () => {
    return(
        [1,2,3]
    )
}
```