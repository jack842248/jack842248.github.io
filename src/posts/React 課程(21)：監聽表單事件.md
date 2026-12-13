---
title: React 課程(21)：監聽表單事件
date: 2026-06-21
tags: ["React"]
cover: "img-cover-react.png"
---
## 監聽Form表單送出事件
```js
const { useState } = React;

const App = () => {
	
	const [searchValue, setSearchValue] = useState("");

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log("開始搜尋");
	}

	return (
		<form onSubmit={handleSubmit}>
			<label htmlFor="search" className="form-label">搜尋</label>
			<input
				id="search"
				type="search"
				name="search"
				className="form-control"
				onChange={(e) => setSearchValue(e.target.value)}
				value={searchValue}
			/>
		</form>
	)
}
```

-----------------------------------------------
## 監聽鍵盤Enter事件
```js
const { useState } = React;

function App() {
	
	const [searchValue, setSearchValue] = useState("");

	const handleEnter = (e) => {
		e.preventDefault();
		if(e.key === 'Enter'){
			console.log("開始搜尋", searchValue);
		}
	}

	return (
		<>
			<label htmlFor="search" className="form-label">搜尋</label>
			<input
				id="search"
				type="search"
				name="search"
				className="form-control"
				onKeyPress={handleEnter}
				onChange={(e) => setSearchValue(e.target.value)}
				value={searchValue}
			/>
		</>
	)
}
```