---
title: React 課程(03)：JSX 標籤屬性規則
date: 2026-06-03
tags: ["React"]
cover: "img-cover-react.png"
---
## JSX標籤屬性規則
* 「class」要改成「className」
```js
const App = () => {
	return(
		<button type="button" class="btn btn-primary">按鈕</button>
	) 
}
```
修改後：
```js
const App = () => {
	return(
		<button type="button" className="btn btn-primary">按鈕</button>
	) 
}
```

-----------------------------------------------
## checkbox
* 「checked」要改成「defaultChecked」。
```js
const App = () => {
	return(
		<input type="checkbox" checked/>
	) 
}
```
修改後：
```js
const App = () => {
	return(
		<input type="checkbox" defaultChecked/>
	) 
}
```

-----------------------------------------------
## input
* 「value」要改成「defaultValue」，值可以被修改。
```js
const App = () => {
	return(
		<input type="text" value="蘋果"/>
	) 
}
```
修改後：
```js
const App = () => {
	return(
		<input type="text" defaultValue="蘋果"/>
	) 
}
```

-----------------------------------------------
* 如果要保留「value」後面就要加上「readOnly」，讓值不可以被修改。
```js
const App = () => {
	return(
		<input type="text" value="蘋果"/>
	) 
}
```
修改後：
```js
const App = () => {
	return(
		<input type="text" value="蘋果" readOnly/>
	) 
}
```

-----------------------------------------------
## label
* 「for」要改成「htmlFor」。
```js
const App = () => {
	return(
		<div>
			<label for="email">信箱</label>
			<input id="email" type="email"/>
		</div>
	) 
}
```
修改後：
```js
const App = () => {
	return(
		<div>
			<label htmlFor="email">信箱</label>
			<input id="email" type="email"/>
		</div>
	) 
}
```

-----------------------------------------------
* 若想省去最外層標籤寫法。
```js
const App = () => {
	return(
		<React.Fragment>
			<label for="email">信箱</label>
			<input id="email" type="email"/>
		</React.Fragment>
	) 
}
```
縮寫：
```js
const App = () => {
	return(
		<>
			<label htmlFor="email">信箱</label>
			<input id="email" type="email"/>
		</>
	) 
}
```

-----------------------------------------------
## select
* 「selected」要改成「defaultValue」。
```js
const App = () => {
	return(
		<select name="fruit" id="fruit">
			<option value="蘋果">蘋果</option>
			<option value="香蕉" selected>香蕉</option>
			<option value="鳳梨">鳳梨</option>
		</select>
	) 
}
```
修改後：
```js
const App = () => {
	return(
		<select name="fruit" id="fruit" defaultValue="香蕉">
			<option value="蘋果">蘋果</option>
			<option value="香蕉">香蕉</option>
			<option value="鳳梨">鳳梨</option>
		</select>
	) 
}
```

-----------------------------------------------
## textarea
* textarea中間的預設文字要改成「defaultValue」。
```js
const App = () => {
	return(
		<textarea name="message" id="message">
			這是預設文字
		</textarea>
	) 
}
```
修改後：
```js
const App = () => {
	return(
		<textarea name="message" id="message" defaultValue="這是預設文字"/>
	) 
}
```

-----------------------------------------------
## HTMLtemplate
* 若想要把後端傳來的HTML，直接呈現在畫面上。
```js
const App = () => {
	const title = '<h1>標題</h1>';
	return(
		<div>
			{title}
		</div>
	) 
}
```
修改後：
```js
const App = () => {
	const title = {
			__html: '<h1>標題</h1>'
	};
	return(
		<div dangerouslySetInnerHTML={ title }></div>
	) 
}
```

-----------------------------------------------
## onChange
* 取得輸入框裡的value。
```js
const App = () => {
	return(
		<input type="text"/>
	) 
}
```
修改後：
```js
const App = () => {
	return(
		<input type="text" onChange={function(e){
			console.log(e.target.value)
		}}/>
	) 
}
```