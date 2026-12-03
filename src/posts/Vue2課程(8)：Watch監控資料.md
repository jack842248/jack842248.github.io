---
title: Vue2課程(8)：Watch監控資料
date: 2021-06-08
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
## watch
* 使用 **watch** 可監聽資料變化並執行動作。
* 適合用在非同步操作或副作用處理（例如 API 呼叫）。

-----------------------------------------------
* 監控資料變化，並在三秒後進行修改。
```html
<div id="app">
  <button type="button" @click="apple = '香蕉'">按鈕</button>
  {{ apple }}
</div>
```
```js
const app = new Vue({
  el:'#app',
  data:{
    apple: '蘋果'
  },
  watch:{
    apple: function(newVal, oldVal){
      // apple 改變時觸發
      setTimeout(()=>{
        this.apple = '蘋果'
      },3000)
    }
  }
});
```

-----------------------------------------------
* 發送驗證碼，並3秒後才能重新發送。
```html
<div id="app">
  <button
    type="button"
    @click="sendOtp = false"
    :disabled="!sendOtp">
    <span v-if="sendOtp">發送驗證碼</span>
    <span v-else>重新發送({{ resendOtp }}秒)</span>
  </button>
</div>
```
```js
const app = new Vue({
  el:'#app',
  data:{
    //是否可以發送
    sendOtp: true,
    //幾秒後可重新發送
    resendOtp: 3,
    //時間倒數
    timer: null
  },
  watch:{
    sendOtp: function(){
      //只有在"重新發送"時，才進行倒數
      if(!this.sendOtp){
        clearInterval(this.timer);
        this.timer = setInterval(()=>{
          //每秒都扣1
          this.resendOtp -= 1;
          //如果倒數完就...
          if(this.resendOtp === 0){
            clearInterval(this.timer);
            this.resendOtp = 3;
            this.sendOtp = true;
          }
        },1000)
      }
    }
  }
});
```

-----------------------------------------------
* 監控路由變化。
```html
<div id="app">
  <div>
    <router-link
      to="home">
      首頁
    </router-link>
    <router-link
      to="about">
      關於我們
    </router-link>
  </div>
</div>
```
```js
const app = new Vue({
  el:'#app',
  watch:{
      $route: function(newVal, oldVal){
          console.log('路由變化',newVal,oldVal)
      }
  },
});
```

