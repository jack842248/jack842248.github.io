---
title: React 課程(28)：自定義 Hook
date: 2026-06-28
tags: ["React"]
cover: "img-cover-react.png"
---
## 抓取滑鼠座標
```js
const {useState, useEffect} = React;

const App = () => {
    const [mouse, setMouse] = useState({});
    useEffect(() => {

		const getMouseEvent = (e) => {
			setMouse({
				x: e.clientX,
				y: e.clientY
			})
		}

		//監聽滑鼠事件
		window.addEventListener('mousemove',getMouseEvent);

		return () => window.removeEventListener('mousemove', getMouseEvent);
    })

    return (
		<>
			<p>滑鼠的X軸坐標：{mouse.x}</p>
			<p>滑鼠的Y軸坐標：{mouse.y}</p>
		</>
    );
};
```
改寫成Hook:
```js
const {useState, useEffect} = React;

const useMousePosition = () => {
    const [mouse, setMouse] = useState({});

    useEffect(() => {
		const getMouseEvent = (e) => {
			setMouse({
				x: e.clientX,
				y: e.clientY
			})
		}
		window.addEventListener('mousemove', getMouseEvent);
		return () => {window.removeEventListener('mousemove', getMouseEvent)}
    })

    return mouse
}

const App = () => {

    const mouse = useMousePosition();

    return (
		<>
			<p>滑鼠的X軸坐標：{mouse.x}</p>
			<p>滑鼠的Y軸坐標：{mouse.y}</p>
		</>
    );
};
```

-----------------------------------------------
## 進階：製作圖片轉動效果
* 如果有安裝 React Developer Tools 使用 useDebugValue 可以觀察數值變化。
```js
const {useState, useEffect, useRef} = React;

// const { useDebugValue } = React;

const useMousePosition = () => {

    const [mouse , setMouse] = useState({});

	// useDebugValue(`useMousePosition:: ${ mouse.x } ${ mouse.y }`)

    useEffect(() => {
      	const getMouseEvent = (e) => {
			setMouse({
				x: e.clientX,
				y: e.clientY
			})
      	}
		window.addEventListener('mousemove',getMouseEvent);
		return () => {window.removeEventListener('mousemove', getMouseEvent)}
    })

    return mouse
}

const App = () => {

    const imgRef = useRef(null);
    const mouse = useMousePosition();

    useEffect(() => {

		const img = imgRef.current;

		// #1 圖片的定位
		const imgPosition = {
			x: img.x + (img.width / 2), // 補充：使用 img.x, img.y 座標才是正確的
			y: img.y + (img.height / 2)
		}

		// #2 取得圖片的與滑鼠的距離差
		const distanceX = imgPosition.x - mouse.x;
		const distanceY = imgPosition.y - mouse.y;

		// #3 使用開平方，讓距離越遠時，差異越小
		const degX = Math.sqrt(Math.abs(distanceX));
		const degY = Math.sqrt(Math.abs(distanceY));

		// #4 加回正負值，製作 transform（開平方都是正值）
		const deg = {
			x: (distanceX < 0) ? degX : (- degX),
			y: (distanceY > 0) ? degY : (- degY)
		}
		// #5 製作 CSS 樣式並套用
		const transform = `rotateY(${deg.x}deg) rotateX(${deg.y}deg)`;
		img.style.transform = transform;
    });


    return (
		<>
			<p>滑鼠的X軸坐標：{mouse.x}</p>
			<p>滑鼠的Y軸坐標：{mouse.y}</p>
			<img
				src="https://images.unsplash.com/photo-1428366890462-dd4baecf492b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80"
				alt=""
				width="50%"
				ref={imgRef}
			/>
		</>
    );
};
```