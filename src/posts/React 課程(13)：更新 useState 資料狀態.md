---
title: React 課程(13)：更新 useState 資料狀態
date: 2026-06-13
tags: ["React"]
cover: "img-cover-react.png"
---
## 了解useState
* useState是React裡的一個函式方法，會回傳一個陣列。
* state是ReadOnly。
```js
const React = {
    version: "18.3.1",

    useState: function(state) {
        return [state, function(newValue){ /* ... */ }];
    },
    
    useEffect: function() { /* ... */ },
    Component: class { /* ... */ }
};
```

-----------------------------------------------
## 點擊按鈕增加
* 此時的console.log()可以正常增測到num增加，但是畫面不同步。
```js
const App = () => {
    let num = 0;
    return (
        <>
            {num}
            <button type="button" onClick={()=>{
                num++;
                console.log(num);
            }}>按鈕</button>
        </>
    )
}
```
使用React hook後：
```js
const { useState } = React;

const App = () => {
		
    //useState內的值會賦予到num
    const [num, setNum] = useState(0);

    return (
        <>
            {num}
            <button type="button" onClick={()=>{
                    setNum(num + 1);
            }}>按鈕</button>
        </>
    )
}
```

-----------------------------------------------
## 綁定輸入框
```js
const App = () => {

    let text = "這是一段文字";

    return (
        <input type="text" value="{text}"/>
    )
}
```
使用React hook後：
```js
const { useState } = React;

const App = () => {
		
    //useState(這裡等於輸入框的value)
    const [ text , setText ] = useState('');
    return (
        <>
            {text}
            <input type="text" onChange={
                (event)=>{
                    setText(event.target.value)
                }
            }/>   
        </>
    )
}
```

-----------------------------------------------
## 陣列應用：減少
```js
const { useState } = React;

const App = () => {
		
		const [ array , setArray ] = useState([1, 2, 3]);
		const reduceArray = () => {

			//若直接操作陣列 可用pop刪除陣列最後一項
			//但是要改成直接用setArray傳遞[1, 2, 3, 4]的結果

			//用「陣列本身長度」去過濾陣列資料
			setArray(array.filter((item)=>item !== array.length));
		}

		return (
				<>
					<ul>
						{
							array.map((item)=>{
								return(
									<li key={item}>{item}</li>
								)
							})
						}  
					</ul>
					<button type="button" onClick={reduceArray}>減少</button>
				</>
		)
}
```

-----------------------------------------------
## 注意非同步事件會造成重複加載
* 因每次更新state資料時，都會重新載入所有資料，若其中有非同步事件，會重新加載造成錯誤。
```js
const { useState } = React;
let num = 1;

const App = () => {
		console.log('更新資料',num++);
		
		const [ array , setArray ] = useState([1, 2, 3]);
		const addArray = ()=> {
			console.log('新增資料',num++);
			setArray([...array,array.length + 1]);
		}

		//若元件裡有非同步事件
		setInterval(()=>{
			console.log('觸發非同步')
		},1000)

		return (
				<>
					{console.log('畫面渲染',num++)}
					<ul>
						{
							array.map((item)=>{
								return(
									<li key={item}>{item}</li>
								)
							})
						}  
					</ul>
					<button type="button" onClick={addArray}>增加</button>
				</>
		)
}
```