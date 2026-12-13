---
title: React 課程(31)：useReducer 進行狀態管理
date: 2026-07-01
tags: ["React"]
cover: "img-cover-react.png"
---
## 在元件裡的數字加減
```js
const {useState} = React;

const App = () => {

    const [num, setNum] = useState(0);

    const increment = () => {
        setNum( num + 1 );
    }

    const decrement = () => {
        setNum( num - 1 );
    }

    return (
        <>
            <button type="button" onClick={ () => decrement() }>-</button>
            {num}
            <button type="button" onClick={ () => increment() }>+</button>
        </>
    );
};
```

-----------------------------------------------
## 改使用useReducer操作
```js
const {useReducer} = React;

const App = () => {
    // useReducer(callback function, state)
    // state 對應 state
    // dispatch 對應 callback function
    const [state, dispatch] = useReducer(
        //state:{num: 1}, action:來自於外層dispatch傳來的參數
        function(state, action){
            switch (action.type) {
                case "INCREMENT":
                    return {
                        num: state.num + 1
                    }
                case "DECREMENT":
                    return {
                        num: state.num - 1
                    }
                default:
                    break;
        }
        return state
      },
      { num: 0 }
    )
    const increment = () => {
      //type:方法名稱(大寫), payload:判斷行為
        dispatch({
            type: "INCREMENT",
        });
    }
    const decrement = () => {
        dispatch({
            type: "DECREMENT",
        });
    }

    return (
        <>
            <button type="button" onClick={ () => decrement() }>-</button>
            {state.num}
            <button type="button" onClick={ () => increment() }>+</button>
        </>
    );
};
```

-----------------------------------------------
## 增加input直接修改數值
```js
const {useReducer} = React;

const App = () => {
    const [state, dispatch] = useReducer(
        function(state, action){
            switch (action.type) {
                case "INCREMENT":
                    return {
                        num: state.num + 1
                    }
                case "DECREMENT":
                    return {
                        num: state.num - 1
                    }
                case "SET_NUM":
                    return {
                        //傳入的參數會被action包起來
                        num: action.payload
                    }
                default:
                    break;
            }
            return state
        },
        { num: 1 }
    )
    const increment = () => {
        dispatch({
            type: "INCREMENT",
        });
    }
    const decrement = () => {
        dispatch({
            type: "DECREMENT",
        });
    }
    const setNum = (e) => {
        //type:方法名稱(大寫), payload:判斷行為
        dispatch({
            type: "SET_NUM",
            //從input傳入的value會是string
            payload: parseInt(e.target.value) 
        });
    }
    return (
        <>
            <button type="button" onClick={ () => decrement() }>-</button>
            {state.num}
            <button type="button" onClick={ () => increment() }>+</button>
            <br/>
            <input type="number" value={state.num} onChange={ (e) => setNum(e) }/>
        </>
    );
};
```

```js

const {useState, useMemo, memo, useCallback, useReducer} = React;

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
    const [text, setText] = useState('');

    const [state, dispatch] = useReducer(
      function(state, action){
        switch (action.type) {
          case "UPDATE_ASCENDING":
            return {
              ...state,
              ascending: action.payload
            }
          case "UPDATE_SEARCH":
            return {
              ...state,
              search: action.payload
            }
          case "UPDATE_ITEMS":
            return {
              ...state,
              items: action.payload
            }
          default:
            return state
        }
      },
      {
        products: ProductsData,
        ascending: true,
        search: '',
        items: []
      }
    )

    const handleAscending = (value) => {
      dispatch({
        type: "UPDATE_ASCENDING",
        payload: value
      })
    }

    const handleSearch = (value) => {
      dispatch({
        type: "UPDATE_SEARCH",
        payload: value
      })
    }

    const handleCheck = useCallback((e) => {
      let itemArray = [];

      if(e.target.checked){
        itemArray = [...state.items, event.target.value]
      }else{
        itemArray = state.items.filter((item) => item !== event.target.value)
      }

      dispatch({
        type: "UPDATE_ITEMS",
        payload: itemArray
      })
    },[state]);

    const filterProducts = useMemo(() => {
		return [...state.products]
			.filter((products) => products.title.match(state.search))
			.sort((a, b) => state.ascending ? a.price - b.price : b.price - a.price )
    },[state])

    return (
		<>
			<p>不在子元件的input: 
				<input
					type="text"
					value={text}
					onChange={e => setText(e.target.value)}
				/>
			</p>
			<p>升降冪：
				<input
					type='checkbox'
					checked={state.ascending}
					onChange={(e) => handleAscending(e.target.checked)}
				/>{state.ascending.toString()}
			</p>
			<p>搜尋：
				<input
					type='search'
					value={state.search}
					onChange={(e) => handleSearch(e.target.value)}
				/>
			</p>
      <p>被勾選的：{state.items}</p>
			<DataTable filterProducts={filterProducts} handleCheck={handleCheck}/>
		</>
    );
};
```