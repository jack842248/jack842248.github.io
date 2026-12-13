---
title: React 課程(06)：用 map 列印資料在 JSX
date: 2026-06-06
tags: ["React"]
cover: "img-cover-react.png"
---
## 將資料用map迴圈渲染JSX
* 迴圈的標籤必須帶上key={i}。
```js
const App = () => {
	//資料
	const products = [
		{
			link: "https://www.google.com.tw/",
			imageUrl: "https://images.unsplash.com/photo-1520013573795-38516d2661e4?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1536&q=80",
			title: "清潔力超強牙刷",
			price: 99,
		},
		{
			link: "https://twitter.com/",
			imageUrl: "https://images.unsplash.com/photo-1618038483079-bfe64dcb17f1?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
			title: "洗刷刷海綿",
			price: 65,
		},
		{
			link: "https://www.facebook.com/WccCasper",
			imageUrl: "https://images.unsplash.com/photo-1546552696-7d5f4e89b0e8?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
			title: "萬用掛勾",
			price: 120,
		},
	];

	return (
		<div className="row row-cols-3">
			{
				products.map((item,i) => {
					return(
						<div className="col" key={i}>
							<a className="card" target="_blank" href={item.link} >
								<img src={item.imageUrl} className="card-img-top object-fit" alt={item.title}/>
								<div className="card-body">
									<span className="text-dark">{item.title}</span>
									<span className="float-end">${item.price}</span>
								</div>
							</a>
						</div>
					) 
				}
			)}
		</div>
	)
}
```