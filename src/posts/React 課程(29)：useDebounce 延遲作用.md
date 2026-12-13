---
title: React 課程(29)：useDebounce 延遲作用
date: 2026-06-29
tags: ["React"]
cover: "img-cover-react.png"
---
## 延遲作用
* useDebounce( value:要監控的值, delay:延遲幾毫秒 )

```js
const {useState, useEffect, useRef} = React;

//延遲的核心架構
const useDebounce = (value, delay) => {

	const [debounceValue, setDebounceValue] = useState(value);

	useEffect(() => {

		const handler = setTimeout(() => {
			setDebounceValue(value);
		}, delay);

		return () => {
			clearTimeout(handler);
		}

	},[value, delay])

	return debounceValue
}


const App = () => {

	const [text, setText] = useState('');

	//使用延遲( 監控的值, 延遲1秒 )
	const debounceText = useDebounce(text, 1000);

	useEffect(() => {
		//若沒有加上延遲，會在每次輸入值時，都觸發一次
		console.log('執行這裡:', debounceText);
	},[debounceText])

	return (
		<input type="text" onChange={(e) => setText(e.target.value)}/>
	)
}
```
