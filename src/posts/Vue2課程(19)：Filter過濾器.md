---
title: Vue2課程(19)：Filters過濾器
date: 2021-06-19
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
## 相似的元件
1. 表格中有時資料需要進行格式化處理再顯示出來，例如：數字加上千分位，數字開頭使用$字號。
```html
<div id="app">
  <table-component></table-component>
</div>
```
```js
Vue.component('table-component',{
data: function(){
  return{
    applePrice: 2000
  }
},

template:`
  <table>
    <thead>
      <tr>
        <th>名稱</th>
        <th>價錢</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>蘋果</td>
        <td>{{ applePrice }}</td>
      </tr>
    </tbody>
  </table>
`
})

const app = new Vue({
el: '#app'
})
```

-----------------------------------------------
2. 讓數字自動加上千分位逗點。
```html
<div id="app">
  <table-component></table-component>
</div>
```
```js
Vue.component('table-component',{
  data: function(){
    return{
      applePrice: 2000
    }
  },
  filters:{
    //price可以得到前項回傳的結果：2000
    formatNumber: function(price){
      return price.toFixed().replace(/./g,function(c, i ,a ){
        return i && c !== "." && ((a.length - i) % 3 === 0)? ',' + c : c;
      })
    }
  },
  template:`
    <table>
      <thead>
        <tr>
          <th>名稱</th>
          <th>價錢</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>蘋果</td>
          <td>{{ applePrice | formatNumber }}</td>
        </tr>
      </tbody>
    </table>
  `
})

const app = new Vue({
  el: '#app'
})
```

-----------------------------------------------
3. 讓數字自動加上$字符號。
```html
<div id="app">
  <table-component></table-component>
</div>
```
```js
Vue.component('table-component',{
  data: function(){
    return{
      applePrice: 2000
    }
  },
  filters:{
    formatNumber: function(price){
      return price.toFixed().replace(/./g,function(c, i ,a ){
        return i && c !== "." && ((a.length - i) % 3 === 0)? ',' + c : c;
      })
    },
    moneySign: function(price){
      return `$ ${price}`
    }
  },
  
  template:`
    <table>
      <thead>
        <tr>
          <th>名稱</th>
          <th>價錢</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>蘋果</td>
          <td>{{ applePrice | formatNumber | moneySign}}</td>
        </tr>
      </tbody>
    </table>
  `
})

const app = new Vue({
  el: '#app'
})
```

-----------------------------------------------
4. 讓filter方法註冊在全域。
```html
<div id="app">
  <table-component></table-component>
</div>
```
```js
Vue.filter('formatNumber',
  function(price){
    return price.toFixed().replace(/./g,function(c, i ,a ){
      return i && c !== "." && ((a.length - i) % 3 === 0)? ',' + c : c;
    })
  },
)
Vue.filter('moneySign',
  function(price){
    return `$ ${price}`
  }
)

Vue.component('table-component',{
  data: function(){
    return{
      applePrice: 2000
    }
  },
  template:`
    <table>
      <thead>
        <tr>
          <th>名稱</th>
          <th>價錢</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>蘋果</td>
          <td>{{ applePrice | formatNumber | moneySign}}</td>
        </tr>
      </tbody>
    </table>
  `
})

const app = new Vue({
  el: '#app'
})
```