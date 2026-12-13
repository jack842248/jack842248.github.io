---
title: React 課程(09)：props 給元件
date: 2026-06-09
tags: ["React"]
cover: "img-cover-react.png"
---
## 傳遞文字
```js
const App = () => {
	return(
		<Card title={"這是要傳給卡片元件的文字"}></Card>
	)
}

const Card = (props) => {
	console.log(props); //{title: "這是要傳給卡片元件的文字"}
	return (
		<h5 className="card-title">{props.title}</h5>  
	)
}
```

-----------------------------------------------
## 多參數範例
```js
const App = () => {
	return(
		<>
			<h2>月月送菜到你家</h2>
			<p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore molestiae facere asperiores sit aspernatur laboriosam ipsum, excepturi fuga, consequuntur cupiditate, nam a doloremque error adipisci nulla reiciendis itaque odio voluptatibus.</p>
			<Card
                className="card mb-4"
                title={"基本版"}
                price={1000}
                content={"基本每週配給，包含高麗菜、空心菜，健康不馬乎"}
                callToAction={"免費試用"}>
            </Card>
			<Card
                className="card mb-4"
                title={"進階版"}
                price={6000}
                content={"奶蛋魚肉經營養師精確估計，適合三人小家庭使用，每週一、四配送"}
                callToAction={"永保健康"}>
            </Card>
			<Card
                className="card mb-4"
                title={"企業版"}
                price={"請洽客服"}
                content={"多少人數均可訂製，5 ~ 1000 人團體均適用"}
                callToAction={"大吃大喝方案"}>
            </Card>
		</>
	)
}

const Card = (props) => {
	return (
		<div className="card mb-4">
			<div className="card-header">
				<h4 className="my-0">{props.title}</h4>
			</div>
			<div className="card-body">
				<h1 className="card-title">{ typeof props.price === 'number' ? `$${props.price}`: props.price }</h1>
				<p>{props.content}</p>
				<button type="button" className="btn btn-outline-primary">{props.callToAction}</button>
			</div>
		</div>
	)
}
```

-----------------------------------------------
## 多參數範例＋解構
```js
const App = () => {
	return(
		<>
			<h2>月月送菜到你家</h2>
			<p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore molestiae facere asperiores sit aspernatur laboriosam ipsum, excepturi fuga, consequuntur cupiditate, nam a doloremque error adipisci nulla reiciendis itaque odio voluptatibus.</p>
			<Card
                className="card mb-4"
                title={"基本版"}
                price={1000}
                content={"基本每週配給，包含高麗菜、空心菜，健康不馬乎"}
                callToAction={"免費試用"}>
            </Card>
			<Card
                className="card mb-4"
                title={"進階版"}
                price={6000}
                content={"奶蛋魚肉經營養師精確估計，適合三人小家庭使用，每週一、四配送"}
                callToAction={"永保健康"}>
            </Card>
			<Card
                className="card mb-4"|
                title={"企業版"}
                price={"請洽客服"}
                content={"多少人數均可訂製，5 ~ 1000 人團體均適用"}
                callToAction={"大吃大喝方案"}>
            </Card>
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
				<h1 className="card-title">{ typeof price === 'number' ? `$${price}`: price }</h1>
				<p>{content}</p>
				<button type="button" className="btn btn-outline-primary">{callToAction}</button>
			</div>
		</div>
	)
}
```

-----------------------------------------------
## 多參數範例＋資料map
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
					return(
                        <Card
                            key={item.id}
                            title={item.title}
                            price={item.price}
                            content={item.content}
                            callToAction={item.callToAction} />
                    ) 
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

				<h1 className="card-title">{ typeof price === 'number' ? `$${price}`: price }</h1>
				{/* 進階範例(將標籤包進去) */}
				{/* <h1 className="card-title">{ typeof price === 'number' ? <>${price}<small>/月</small></>: price }</h1> */}

				<p>{content}</p>
				<button type="button" className="btn btn-outline-primary">{callToAction}</button>
			</div>
		</div>
	)
}
```