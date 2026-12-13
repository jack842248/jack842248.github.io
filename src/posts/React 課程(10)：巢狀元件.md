---
title: React 課程(10)：巢狀元件
date: 2026-06-10
tags: ["React"]
cover: "img-cover-react.png"
---
## 巢狀元件範例
* 結構： App > card > PrimaryButton
* 透過在標籤屬性把資料傳給props子元件
```js
const App = () => {
	const products = [
		{
			id: 1,
			title: "基本版",
			price: 1000,
			content: "基本每週配給，包含高麗菜、空心菜，健康不馬乎",
			callToAction: "免費試用"
		},
		{
			id: 2,
			title: "進階版",
			price: 6000,
			content: "奶蛋魚肉經營養師精確估計，適合三人小家庭使用，每週一、四配送",
			callToAction: "永保健康"
		},
		{
			id: 3,
			title: "企業版",
			price: "請洽客服",
			content: "多少人數均可訂製，5 ~ 1000 人團體均適用",
			callToAction: "大吃大喝方案"
		},
		
	]
	return(
		<>
			<h2>月月送菜到你家</h2>
			<p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore molestiae facere asperiores sit aspernatur laboriosam ipsum, excepturi fuga, consequuntur cupiditate, nam a doloremque error adipisci nulla reiciendis itaque odio voluptatibus.</p>
			{
				products.map((item)=>{
					return <Card key={item.id} title={item.title} price={item.price} content={item.content} callToAction={item.callToAction} />
				})
			}
		</>
	)
}

const Card = ({title, price, content, callToAction}) => {
	return (
		<div className="card mb-4">
			<div className="card-header">
				<h4 className="my-0">{title}</h4>
			</div>
			<div className="card-body">
				<h1 className="card-title">{ typeof price === 'number' ? <>${price}<small>/月</small></>: price }</h1>
				<p>{content}</p>
				{
					title === '企業版'?
					<PrimaryButton className="btn-primary" callToAction={callToAction}/>:
					<PrimaryButton className="btn-outline-primary" callToAction={callToAction}/>
				}
			</div>
		</div>
	)
}

const PrimaryButton = ({className, callToAction}) => {
	return (
		<button
            type="button"
            className={`btn ${className}`}>
            {callToAction}
        </button>
	)
}
```

-----------------------------------------------
## 巢狀元件＋Children 
* 如果是夾帶在子元件標籤裡的內容，就可以用children參數來接收
```js
const App = () => {
	const products = [
		{
			id: 1,
			title: "基本版",
			price: 1000,
			content: "基本每週配給，包含高麗菜、空心菜，健康不馬乎",
			callToAction: "免費試用"
		},
		{
			id: 2,
			title: "進階版",
			price: 6000,
			content: "奶蛋魚肉經營養師精確估計，適合三人小家庭使用，每週一、四配送",
			callToAction: "永保健康"
		},
		{
			id: 3,
			title: "企業版",
			price: "請洽客服",
			content: "多少人數均可訂製，5 ~ 1000 人團體均適用",
			callToAction: "大吃大喝方案"
		},
		
	]
	return(
		<>
			<h2>月月送菜到你家</h2>
			<p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore molestiae facere asperiores sit aspernatur laboriosam ipsum, excepturi fuga, consequuntur cupiditate, nam a doloremque error adipisci nulla reiciendis itaque odio voluptatibus.</p>
			{
				products.map((item)=>{
					return <Card key={item.id} title={item.title} price={item.price} content={item.content} callToAction={item.callToAction} />
				})
			}
		</>
	)
}

const Card = ({title, price, content, callToAction}) => {
	return (
		<div className="card mb-4">
			<div className="card-header">
				<h4 className="my-0">{title}</h4>
			</div>
			<div className="card-body">
				<h1 className="card-title">{ typeof price === 'number' ? <>${price}<small>/月</small></>: price }</h1>
				<p>{content}</p>
				{
					title === '企業版'?
					<PrimaryButton className="btn-primary" callToAction={callToAction}>

                        {/* callToAction夾帶在元件中間 */}
						{callToAction}

					</PrimaryButton>:
					<PrimaryButton className="btn-outline-primary" callToAction={callToAction}>

                        {/* callToAction夾帶在元件中間 */}
						{callToAction}

					</PrimaryButton>
				}
			</div>
		</div>
	)
}

//元件利用children 可以將callToAction 的值取出
const PrimaryButton = ({className, children}) => {
	return (
		<button
            type="button"
            className={`btn ${className}`}>
            {callToAction}
        </button>
	)
}
```