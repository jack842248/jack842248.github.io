---
title: Vue2課程(32)：全域註冊filter方法
date: 2021-07-01
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
## 全域註冊filter方法
* 在src底下建立filters/currency.js
```js
//currency.js
export default function (num) {
    const n = Number(num);
    //如果 num是「空值類型」，但不是 0 → return ''，ex.undefined、null、''
    if (!num && num !== 0) {
        return '';
    }
    //判斷「這個值是不是 Not a Number」
    if (isNaN(n)) {
        return '';
    }
    return `$${n.toFixed(0).replace(/./g, (c, i, a) => {
        const currency = (i && c !== '.' && ((a.length - i) % 3 === 0) ? `, ${c}`.replace(/\s/g, '') : c);
        return currency;
    })}`;
}
```

-----------------------------------------------
* 再到main.js引入。
```js
//main.js
import Vue from 'vue'
import App from './App'

//引入貨幣過濾器
import currency from './filters/currency.js';
Vue.filter('currency',currency);

new Vue({
  router,
  render: createElement => createElement(App),
}).$mount('#app')
```

-----------------------------------------------
* 在要使用的元件上直接使用。
```html
<!-- Products.vue -->
<table class="table table-striped table-sm">
    <thead>
        <tr>
            <th scope="col">分類</th>
            <th scope="col">產品名稱</th>
            <th scope="col">原價</th>
            <th scope="col">售價</th>
            <th scope="col">是否未啟用</th>
            <th scope="col">編輯</th>
        </tr>
    </thead>
    <tbody>
        <tr v-for="item in products" :key="item.id">
            <td>{{ item.category }}</td>
            <td>{{ item.title }}</td>
            <td>{{ item.origin_price | currency }}</td>
            <td>{{ item.price | currency }}</td>
            <td>
                <span v-if="item.is_enabled == 1">啟用</span>
                <span v-else>未啟用</span>
            </td>
            <td>
                <button
                    type="button"
                    class="btn btn-sm btn-outline-primary"
                    @click="openModal(false,item)"
                >
                    編輯
                </button>
                <button
                    type="button"
                    class="btn btn-sm btn-danger"
                    @click="openConfirmModal(item)"
                >
                    刪除
                </button>
            </td>
        </tr>
    </tbody>
</table>
```