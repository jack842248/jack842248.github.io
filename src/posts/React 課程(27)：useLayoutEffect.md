---
title: React 課程(27)：useLayoutEffect
date: 2026-06-27
tags: ["React"]
cover: "img-cover-react.png"
---
## 了解 useLayoutEffect 的生命週期
* 執行優先序：畫面渲染 --> useLayoutEffect --> useEffect
```js
const {useState, useEffect, useLayoutEffect} = React;

const App = () => {

	useEffect(() => {
		console.log('useEffect 被觸發了'); //第三
	})

	useLayoutEffect(() => {
		console.log('useLayoutEffect 被觸發了'); //第二
	})

	console.log('畫面被渲染了'); //第一

	return (
		<p>這只是一段文字</p>
	);
};
```