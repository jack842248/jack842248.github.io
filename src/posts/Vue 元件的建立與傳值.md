---
title: Vue 元件的建立與傳值
date: 2021-06-08
tags: ["Vue2"]
cover: 'img-cover-vue2.png'
---
## 元件(Component)
* 元件資料是獨立運作，也可以重複使用。
* 元件裡面可以再包元件。
* 建立元件有兩種方式:
    * 全域註冊 : 使用Vue.component()建立，其他app也可以使用。
    * 局部註冊 : 在app裡使用components建立，只有app自己可以使用。

-----------------------------------------------
## 全域註冊元件
1. 使用Vue.component()建立，第一個參數自訂[標籤名稱]。
2. 在HTML建立一個類型為 **text/x-template** 的\<script>，並賦予一個[id]名稱。
3. 並在底下建立元件結構。
4. 在 **Vue.component()** ，使用[template]對應\<script>的[id]。
5. 在HTML上使用自訂[標籤名稱]。
```html
<div id="app">
  <!-- 5. -->
  <list-com></list-com>
</div>
<!-- 2. -->
<script type="text/x-template" id="list-com">
  <!-- 3. -->
  <ul>
    <li>蘋果</li>
    <li>香蕉</li>
    <li>鳳梨</li>
  </ul>
</script>
```

```js
Vue.component("list-com",{   //1.
  template: "#list-com"  //4.
});

let app = new Vue({
  el: "#app"
});
```

-----------------------------------------------
## 局部註冊元件
1. 在app裡使用[components]建立元件。
2. 先自訂[標籤名稱]。
3. 使用物件方式，帶入[template]，並建立元件結構。
4. 在HTML上使用自訂[標籤名稱]。
```html
<div id="app">
  <list-com></list-com>
</div>
```

```js
let app = new Vue({
  el: "#app",
  components:{
    "list-com":{
      template:
      `
      <ul>
        <li>蘋果</li>
        <li>香蕉</li>
        <li>鳳梨</li>
      </ul>
      `
    }
  }
});
```

-----------------------------------------------
## 元件的data資料
`元件的data需使用function(){return{...}}`
```html
<div id="app">
  <num-btn></num-btn>
</div>
<script type="text/x-template" id="num-btn">
  <button @click="num += 1">{{num}}</button>
</script>
```

```js
Vue.component("num-btn",{
  template: "#num-btn",
  data: function(){
    return {
      num: 50
    }
  }
});

let app = new Vue({
  el: "#app"
});
```
### 元件的陣列資料
```html
<div id="app">
  <fruit-list></fruit-list>
</div>
<script type="text/x-template" id="fruit-list">
  <ul>
    <li v-for="fruit in fruits">{{fruit.name}}</li>
  </ul>
</script>
```

```js
Vue.component("fruit-list",{
  template: "#fruit-list",
  data: function(){
    return{
      fruits:[
        {name:"蘋果",amount:100},
        {name:"香蕉",amount:300},
        {name:"鳳梨",amount:500}
      ]
    }
  }
});

let app = new Vue({
  el: "#app"
});
```
### 元件的ajax資料
`因ajax載入與顯示有時間差，要在該元件上使用v-if來確保資料載入`
```html
<div id="app">
  <div class="row">
    <div class="col-4">
      <user-card></user-card>
    </div>
  </div>
</div>
<script type="text/x-template" id="user-card">
  <div class="card" v-if="user.cell">
    <img class="card-img-top" :src="user.picture.large">
    <div class="card-body">
      <div class="card-title">{{user.name.title}}{{user.name.first}}{{user.name.last}}</div>
      <div class="card-text">{{user.email}}</div>
    </div>
  </div>
</script>
```

```js
Vue.component("user-card",{
  template: "#user-card",
  data: function(){
    return {
      user: {}
    }
  },
  created: function(){
    let vm = this;
    $.ajax({
      url: "https://randomuser.me/api/"
    }).done(function(data){
      vm.user = data.results[0];
    });
  }
})

let app = new Vue({
  el: "#app"
});
```
`使用keep-alive 標籤可以讓元件被消失後再顯示時，不重新載入ajax`

-----------------------------------------------
## 使用props將資料傳入元件
1. 使用props以陣列方式傳入屬性名稱。
2. 在標籤上動態綁定屬性，並賦予值。`此時更動傳入的屬性會出現單向數據流的錯誤`
3. 使用一個新的data來接收props傳入的資料。
4. 在元件建構上套用新的data資料。
```html
<div id="app">
  <!-- 2. -->
  <num-btn :num="num"></num-btn>
</div>
<script type="text/x-template" id="num-btn">
  <!-- 4. -->
  <button @click="newnum += 1">{{newnum}}</button>
</script>
```

```js
Vue.component("num-btn",{
  template: "#num-btn",
  props: ["num"],  //1.
  data: function(){
    return{
      newnum: this.num  //3.
    }
  }
});

let app = new Vue({
  el: "#app",
  data:{
    num: 50
  }
});
```
### 使用props將陣列傳入元件
```html
<div id="app">
  <fruit-list :fruits="fruits"></fruit-list>
</div>
<script type="text/x-template" id="fruit-list">
  <ul>
    <li v-for="fruit in newfruits">{{fruit.name}}</li>
  </ul>
</script>
```

```js
Vue.component("fruit-list",{
  template: "#fruit-list",
  props: ["fruits"],
  data: function(){
    return{
      newfruits: this.fruits
    }
  }
});

let app = new Vue({
  el: "#app",
  data:{
    fruits:[
      {name:"蘋果",amount:100},
      {name:"香蕉",amount:300},
      {name:"鳳梨",amount:500}
    ]
  }
});
```
### 使用props將ajax傳入元件
`因ajax載入與顯示有時間差，要在該標籤上使用v-if來確保資料載入`
```html
<div id="app">
  <div class="row">
    <div class="col-4">
      <user-card :user="user" v-if="user.cell"></user-card>
    </div>
  </div>
</div>
<script type="text/x-template" id="user-card">
  <div class="card">
    <img class="card-img-top" :src="newuser.picture.large">
    <div class="card-body">
      <div class="card-title">{{newuser.name.title}}{{newuser.name.first}}{{newuser.name.last}}</div>
      <div class="card-text">{{newuser.email}}</div>
    </div>
  </div>
</script>
```

```js
Vue.component("user-card",{
  props:["user"],
  template: "#user-card",
  data: function(){
    return {
      newuser: this.user
    }
  }
})

let app = new Vue({
  el: "#app",
  data:{
    user: {},
  },
  created: function(){
    $.ajax({
      url: "https://randomuser.me/api/"
    }).done(function(data){
      app.user = data.results[0];
    });
  }
});
```

-----------------------------------------------
## props傳入的型別和預設值
```html
<div id="app">
  <!-- 50 -->
  <num-input :num="num"></num-input>
  <!-- 300 -->
  <num-input></num-input>
</div>
<script type="text/x-template" id="num-input">
  <div>
    <input type="text" v-model="newnum">
    <p>{{newnum}}</p>
  </div>
</script>
```

```js
Vue.component("num-input",{
  template: "#num-input",
  props:{
    num:{
      type: Number,
      default: 300
    }
  },
  data: function(){
    return {
      newnum: this.num
    }
  }
});

let app = new Vue({
  el: "#app",
  data:{
    num: 50
  }
});
```

-----------------------------------------------
## 使用$emit()讓元件方法影響到外層data
1. 先建立好元件的template。
2. 在元件的methods上新增[addCash1]方法，並將使用$emit()，傳出一個[item]。
3. 在HTML上使用自訂標籤，並在該標籤上使用v-on:[item]，然後呼叫[addCash2]方法。
4. 在methods方法中新增[addCash2]方法。
```html
<div id="app">
  <p>{{num}}</p>
  <button @click="num += 1">按鈕B</button>
  <num-btn v-on:event="addNum2"></num-btn>
</div>
<script type="text/x-template" id="num-btn">
  <button @click="addNum1">按鈕A</button>
</script>
```

```js
Vue.component("num-btn",{
  template: "#num-btn",
  methods:{
    addNum1: function(){
      this.$emit("event")
    }
  }
});

let app =new Vue({
  el: "#app",
  data:{
    num: 50
  },
  methods:{
    addNum2: function(){
      this.num += 1;
    }
  }
});
```