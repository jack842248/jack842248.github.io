---
title: React 課程(37)：實作跨元件傳遞資料
date: 2026-07-07
tags: ["React"]
cover: "img-cover-react.png"
---
1. 建立store/store.js
```js
//store.js
import { createContext } from "react";

const CartContext = createContext({});

export default CartContext;
```

2. 父層使用 useReducer 統一處理事件，並將 CartReducer 作為 value 傳給全域
```js
//App.js
import { useReducer } from 'react';
import CartContext from './store/store';

import Navbar from './components/Navbar';
import Products from './components/Products';
import Cart from './components/Cart';

const App = () => {
    const CartReducer = useReducer((state,action)=>{
        console.log('action', action);
        switch (action.type) {
            default:
                return state
        }
    },{
        cartList: []
    });

    return (
        <CartContext.Provider value={CartReducer}>
            <Navbar />
            <div className="container mt-3">
                <div className="row">
                    <div className="col-md-7">
                        <Products />
                    </div>
                    <div className="col-md-5">
                        <Cart />
                    </div>
                </div>
            </div>
        </CartContext.Provider>
    );
}
```

3. 子元件使用 useContext 去接收 CartContext
```js
import { useContext } from 'react';
import productsData from "../assets/productsData";
import CartContext from "../store/store";

const Products = () => {

    const [state, dispatch] = useContext(CartContext);

    return (
        <div className="row g-3">
            {productsData.map((product) => {
                return (
                    <div
                        className="col-sm-6 col-lg-4"
                        key={product.key}>
                        <div className="card">
                            <img
                                src={product.img}
                                className="card-img-top"
                                alt={product.title}
                            />
                            <div className="card-body">
                                <h6 className="card-title">
                                    {product.title}
                                    <span className="float-end">NT${product.price}</span>
                                </h6>
                                <button
                                    type="button"
                                    className="btn btn-outline-primary w-100"
                                    onClick={() => {
                                        dispatch({
                                            type: 'ADD_TO_CART',
                                            payload: {
                                                ...product,
                                                qty: 1,
                                            },
                                        });
                                    }}>
                                    加入購物車
                                </button>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default Products;
```