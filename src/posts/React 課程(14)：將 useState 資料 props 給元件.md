---
title: React 課程(14)：將 useState 資料 props 給元件
date: 2026-06-14
tags: ["React"]
cover: "img-cover-react.png"
---
## useState物件資料傳給子元件
```js
const { useState } = React;

const App = () => {
	
	const [person, setPerson] = useState({
		name: '小明'
	});

	return(
		<div>
			<h5>我是{person.name}</h5>
			<Card person={person}></Card>
		</div>
	)
}

const Card = (props) => {
	return (
		<div className="card">
			<div className="card-body">
				{props.person.name}
			</div>
		</div>
	)
}
```

-----------------------------------------------
## useState資料傳給input元件
```js
const { useState } = React;

const App = () => {
	
	const [ text, setText ] = useState("請搜尋看看");

    //這裡定義一個方法
	const onSearchHandler = (e) => {
		setText(e.target.value)
	}

	return(
		<div className="row">
			<div className="col">

                {/* 這裡直接將方法傳給子元件使用 */}
				<SearchBar onSearchHandler={onSearchHandler}></SearchBar>

				<hr/>
				{text}
			</div>
		</div>   
	)
}

const SearchBar = (onSearchHandler) => {
	return (
		<div className="form-group">
			<label htmlFor="search" className="form-label">搜尋</label>
			<input id="search" type="text" className="form-control" onChange={onSearchHandler}/>
		</div>
	)
}
```