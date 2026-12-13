---
title: React 課程(26)：使用 memo 和 useCallback 保護子元件
date: 2026-06-26
tags: ["React"]
cover: "img-cover-react.png"
---
* memo 保護子元件不被無關的父層參數給污染。
* useCallback 讓在父層要傳給子元件的「方法」不污染到子元件。 

-----------------------------------------------
## memo 保護子元件
* 父層傳 filterProducts 給子元件 DataTable ，正常情況當 search 或 ascending 有變動時，子元件才會改變，但是事實上父層資料只要一變動，子元件也會重新渲染，遇到這種情形時，可以讓子元件使用 memo 方法包裹，避免父層不斷讓子元件重新渲染。
```js 
const {useState, useMemo, memo} = React;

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

const DataTable = memo(({filterProducts}) => {
    console.log('元件被渲染');
    return(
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
    )
})

const App = () => {
    const [products, setProducts] = useState(ProductsData);
    const [ascending, setAscending] = useState(true);
    const [search, setSearch] = useState('');
    const [text, setText] = useState('');

    const filterProducts = useMemo(()=>{
		return [...products]
			.filter((products) => products.title.match(search))
			.sort((a,b)=> ascending ? a.price - b.price : b.price - a.price )
    },[search, ascending])

    return (
		<>
			<p>不在子元件的input:
				<input
					type="text"
					value={text}
					onChange={e => setText(e.target.value)}/>
			</p>
			<p>升降冪：
				<input
					type='checkbox'
					checked={ascending}
					onChange={(e) => setAscending(e.target.checked)}/>{ascending.toString()}
			</p>
			<p>搜尋：
				<input
					type='search'
					value={search}
					onChange={(e) => setSearch(e.target.value)}/>
			</p>
		
			<DataTable filterProducts={filterProducts}/>
		</>
    );
  };
```

-----------------------------------------------
## useCallback 保護方法
* 父層元件定義了一個方法，他將傳給子元件作用，但是在父層元件有其他方法在作用時，會重新選染整個父層，因此導致子元件察覺變更而被重新渲染，因此可以使用 useCallback 方法，將父層方法包裹，避免被其他方法給重新渲染。
```js
const {useState, useMemo, memo, useCallback} = React;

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

const DataTable = memo(({filterProducts, handleCheck}) => {
    console.log('元件被渲染');
    return(
      	<table className="table">
			<tbody>
				{
					filterProducts.map((product) => {
						return (
							<tr key={product.id}>
								<td>{product.title}</td>
								<td>{product.price}</td>
								<td><input type="checkbox" value={product.title} onChange={handleCheck}/></td>
							</tr>
						)
					})
				}
			</tbody>
        </table>
    )
  })

const App = () => {
    const [products, setProducts] = useState(ProductsData);
    const [ascending, setAscending] = useState(true);
    const [search, setSearch] = useState('');
    const [text, setText] = useState('');
    const [items, setItem] = useState([]);

    const handleCheck = useCallback((e) => {
		if(e.target.checked){
			setItem([...items, event.target.value])
		}else{
			setItem(items.filter((item) => item !== event.target.value))
		}
    },[items]);

    const filterProducts = useMemo(() => {
		return [...products]
			.filter((products) => products.title.match(search))
			.sort((a, b) => ascending ? a.price - b.price : b.price - a.price )
    },[search, ascending])

    return (
		<>
			<p>不在子元件的input: 
				<input
					type="text"
					value={text}
					onChange={(e) => setText(e.target.value)}
				/>
			</p>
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
			<p>被勾選的：{items}</p>
			<DataTable
				filterProducts={filterProducts}
				handleCheck={handleCheck}
			/>
		</>
    );
};
```