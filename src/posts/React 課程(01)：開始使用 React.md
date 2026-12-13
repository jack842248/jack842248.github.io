---
title: React 課程(01)：開始使用 React
date: 2026-06-01
tags: ["React"]
cover: "img-cover-react.png"
---
## 步驟一
* 在body尾端加上
* 在發佈網頁之前需將「development.js」替換成「production.min.js」。
* Babel 的運作原理： babel.min.js 載入後，會在網頁上到處尋找 `<script type="text/babel">`。找到之後，它會讀取裡面的文字，轉譯成瀏覽器看得懂的普通 JavaScript，然後動態建立一個 `<script>` 標籤並利用 appendChild 塞回網頁的 `<body>` 或 `<head>` 中執行。
```html
<script src="https://unpkg.com/react@18/umd/react.development.js" crossorigin></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js" crossorigin></script>

<script src="https://unpkg.com/babel-standalone@6/babel.min.js"></script>
```

-----------------------------------------------
## 步驟二：檢查載入
* 檢查資源有沒有正確載入
```html
<script type="text/babel">
console.log(React,ReactDOM);
</script>
```

-----------------------------------------------
## 步驟三：建立root根標籤
```html
<div id="root"></div>
```

-----------------------------------------------
## 步驟四：建立App元件
* 元件開頭一定要大寫
```html
<div id="root"></div>
<script type="text/babel">
const App = () => {
	return(
		<h1>React 我來了</h1>
	) 
}
</script>
```

-----------------------------------------------
## 步驟五：綁定根標籤
* 將React函式庫綁定根標籤(root)
```html
<div id="root"></div>
<script type="text/babel">
const App = () => {
	return(
		<h1>React 我來了</h1>
	) 
}
const el = document.getElementById('root');
const root = ReactDOM.createRoot(el);
</script>
```

-----------------------------------------------
## 步驟六：渲染畫面
```html
<div id="root"></div>
<script type="text/babel">
const App = () => {
	return(
		<h1>React 我來了</h1>
	) 
}
const el = document.getElementById('root');
const root = ReactDOM.createRoot(el);
root.render(<App/>);
</script>
```

-----------------------------------------------
## 步驟七：使用卡片元件
* class要換成className
* img必須要有結尾/。
```html
<script type="text/babel">
const App = () => {
	return(
		<div className="card">
			<img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2346&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className="card-img-top" alt="..."/>
			<div className="card-body">
				<h5 className="card-title">Card title</h5>
				<p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
				<a href="#" className="btn btn-primary">Go somewhere</a>
			</div>
		</div>
	) 
}

//簡化寫法
ReactDOM
	.createRoot(document.getElementById('root'))
	.render(<App/>);
</script>
```

-----------------------------------------------
## 步驟八：資料抽換
* 使用卡片元件
* class要換成className
* img必須要有結尾/。
```html
<script type="text/babel" data-presets="react">

const App = () => {

	const data = {
		imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2346&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
		title: '探索蔚藍：夏日海灘極致指南',
		content: '遠離城市的喧囂，踏上細軟的金色沙灘。聽著海浪拍打海岸的節奏，感受海風溫柔地拂過臉龐。無論你是想躺在遮陽傘下空空如也地發呆，還是渴望躍入湛藍的海水中衝浪冒險，這裡都能滿足你對夏天的一切美好幻想。',
		link: "https://example.com/summer-beach-escape"
	}
  
  	return(
		<div className="card" style={{width:'18rem'}}>
			<img src={ data.imageUrl } className="card-img-top" alt="..."/>
			<div className="card-body">
				<h5 className="card-title">{ data.title }</h5>
				<p className="card-text">{ data.content }</p>
				<a href={ data.link } className="btn btn-primary">Go somewhere</a>
			</div>
		</div>
	)
}

ReactDOM
	.createRoot(document.getElementById('root'))
	.render(<App/>);
</script>
```