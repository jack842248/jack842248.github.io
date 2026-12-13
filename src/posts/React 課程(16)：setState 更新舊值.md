---
title: React 課程(16)：setState 更新舊值
date: 2026-06-16
tags: ["React"]
cover: "img-cover-react.png"
---
## 合併陣列範例
* 預期結果：將空陣列與新陣列合併。
* prev 是最新狀態。
```js
const { useState, useEffect } = React;

const App = () => {

	const [array, setArray] = useState([]);
	
	const concatArrayData = () => {
		const newArray = [{num:1}, {num:2}, {num:3}];

		//錯誤寫法：將空陣列與新陣列合併
		// setArray([...array,...newArray]);

		//正確寫法
		setArray((prev) => {
			return [...prev, ...newArray]
		})
  	}

	useEffect(() => {
		setInterval(() => {
			concatArrayData();
		},1000)
	},[]);


	return(
		<>
			<ul>  
				{
					array.map((item, index) => {
						return(
							<li key={index}>{item.num}</li>
						)
					})
				}
			</ul>
			<button type="button" onClick={concatArrayData}>按鈕</button>
		</>
	)
}
```

-----------------------------------------------
## 合併陣列範例
* 預期結果：點擊按鈕讓數字+3。
```js
const {useState, useEffect} = React;

const App = () => {
  
	const [count, setCount] = useState(0);

	const handleClick = () => {

		//錯誤寫法
		//setCount(count + 1);
		//setCount(count + 1);
		//setCount(count + 1);

		//正確寫法
		setCount((prev) => prev + 1);
		setCount((prev) => prev + 1);
		setCount((prev) => prev + 1);
	}

	return(
		<>
			{count}
			<button type="button" onClick={handleClick}>按鈕</button>
		</>
	)
}
```
