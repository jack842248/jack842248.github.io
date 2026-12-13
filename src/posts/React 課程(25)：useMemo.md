---
title: React 課程(25)：useMemo
date: 2026-06-25
tags: ["React"]
cover: "img-cover-react.png"
---
## useMemo
* total 會因為資料更新而即時更新，因此也會馬上算出正確總價。
```js
const {useState} = React;

const App = () => {
	const [price, setPrice] = useState(0);
	const [qty, setQty] = useState(0);
	const total = price * qty;

	return (
		<>
			<p>
				<input
					type="number"
					value={price}
					onChange={(e) => setPrice(parseInt(e.target.value))}
				/> 價錢：{price}
			</p>
			<p>
				<input
					type="number"
					value={qty}
					onChange={(e) => setQty(parseInt(e.target.value))}
				/> 數量：{qty}
			</p>
			<p>總價：{total}</p>
		</>
	)
}
```
使用useMemo改寫:
```js
const {useState, useMemo} = React;

const App = () => {
	const [price, setPrice] = useState(0);
	const [qty, setQty] = useState(0);

	const total = useMemo(() => {
		return price * qty
	},[price, qty])
 
	return (
		<>
			<p>
				<input
					type="number"
					value={price}
					onChange={(e) => setPrice(parseInt(e.target.value))}
				/> 價錢：{price}
			</p>
			<p>
				<input
					type="number"
					value={qty}
					onChange={(e) => setQty(parseInt(e.target.value))}
				/> 數量：{qty}
			</p>
			<p>總價：{total}</p>
		</>
	)
}
```

-----------------------------------------------
## 用useMemo製作搜尋與排序
```js
const {useState, useMemo} = React;
const ProductsData = [
    {
		id: 1,
		title: '多色餅乾',
		imageUrl:
			'https://images.unsplash.com/photo-1576717585968-8ea8166b89b8?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
		price: 80,
    },
    {
		id: 2,
		title: '綠色馬卡龍',
		imageUrl:
			'https://images.unsplash.com/photo-1623066463831-3f7f6762734d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1135&q=80',
		price: 120,
    },
    {
		id: 3,
		title: '甜蜜左擁右抱',
		imageUrl:
			'https://images.unsplash.com/photo-1558312657-b2dead03d494?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
		price: 200,
    },
    {
		id: 4,
		title: '巧克力心連心',
		imageUrl:
			'https://images.unsplash.com/photo-1606913084603-3e7702b01627?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
		price: 160,
    },
    {
		id: 5,
		title: '粉係馬卡龍',
		imageUrl:
			'https://images.unsplash.com/photo-1612201142855-7873bc1661b4?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
		price: 120,
    },
];

const App = () => {
    const [products, setProducts] = useState(ProductsData);
    const [ascending, setAscending] = useState(true);
    const [search, setSearch] = useState('');

    const filterProducts = useMemo(() => {
		return [...products]
			.filter((products) => products.title.match(search))
			.sort((a,b)=> ascending ? a.price - b.price : b.price - a.price )
    },[search, ascending])

    return (
		<>
			<p>升降冪：
				<input
					type='checkbox'
					checked={ascending}
					onChange={(e) => setAscending(e.target.checked)}
				/>{ascending.toString()}
			</p>
			<p>搜尋：
				<input
					type='search'
					value={search}
					onChange={(e) => setSearch(e.target.value)}
				/>
			</p>
			<table className="table">
				<tbody>
					{
						filterProducts.map((product) => {
							return (
								<tr key={product.id}>
									<td>{product.title}</td>
									<td>{product.price}</td>
								</tr>
							)
						})
					}
				</tbody>
			</table>
		</>
    );
  };
```