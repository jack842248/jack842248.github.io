---
title: Vue2課程(21)：Directive操作DOM
date: 2021-06-21
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
## Directive自訂指令生命週期
|英文|中文|觸發時機|el狀態|
|---|---|---|---|
|bind|初始化|第一次綁定到元素時調用|DOM 還沒插入畫面|
|inserted|DOM可用|元素已插入 DOM|DOM 已存在|
|update|資料變動|元素更新前（VNode 更新時）|
|componentUpdated|DOM更新完成|元素與子節點更新完成|DOM 完整更新|
|unbind|清理timer|指令解除綁定（元件銷毀）|DOM 即將移除|

```html
<div id="app">
  <input type="text" v-demo>
</div>
```
```js
Vue.directive('demo', {
  //初始化
  bind: function(el, binding, vnode){
    console.log('bind：指令綁定到元素')
    console.log(el)
  },

  //元素插入DOM
  inserted: function(el, binding, vnode){
    console.log('inserted：已插入 DOM')
  },

  //資料變動觸發
  update: function(el, binding, vnode, oldVnode){
    console.log('update：資料更新中')
    console.log('新值:', binding.value)
    console.log('舊值:', binding.oldValue)
  },

  //DOM更新完成（最終狀態）
  componentUpdated: function(el, binding, vnode, oldVnode){
    console.log('componentUpdated：DOM 更新完成')
  },

  //指令解除綁定（元件銷毀）
  unbind: function(el, binding, vnode){
    console.log('unbind：指令解除綁定，準備清理')
  }
})

const app = new Vue({
  el: '#app'
})
```

-----------------------------------------------
## 讓重整頁面就focus輸入框
* el是有用v-bind綁定的元素。
```html
<div id="app">
  <input type="text" v-focus>
</div>
```
```js
Vue.directive('focus',{
  inserted: function(el){
    console.log(el); //<input type="text">
    el.focus()
  }
})

const app = new Vue({
  el: '#app'
})
```

-----------------------------------------------
## email驗證輸入框
* update是去偵測data的資料有無變動。
```html
<div id="app">
  <input type="text" v-model="email" v-validation="email">
</div>
```
```js
Vue.directive('validation',{
//初始化先將樣式綁定bootstrap
bind: function(el){
  el.className = 'form-control';
},
update: function(el){
  const inputValue = el.value;
  //驗證信箱的正規式
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailRegex.test(inputValue)){
    el.className = 'form-control is-invalid';
  }else{
    el.className = 'form-control is-valid';
  }
},
})

const app = new Vue({
  el: '#app',
  data:{
    email: ''
  }
})
```

-----------------------------------------------
## 利用節點找出v-model的值
* update是去偵測data的資料有無變動。
```html
<div id="app">
  <input type="text" v-model="email" v-validation="email">
</div>
```
```js
Vue.directive('validation',{
  bind: function(el, binding, vnode){
    const modelKey = vnode.data.directives.find((item)=>{
      return item.name == 'model'
    }).expression;

    console.log(modelKey); //email

    const modelValue = vnode.context[modelKey];

    console.log(modelValue); //''
  },
})

const app = new Vue({
  el: '#app',
  data:{
    email: ''
  }
})
```

