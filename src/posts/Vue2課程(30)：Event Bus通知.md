---
title: Vue2課程(30)：Event Bus通知
date: 2021-06-30
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
## alert-message
* 在src底下建立一支bus.js。
```js
//message.js
import Vue from 'vue';

Vue.prototype.$bus = new Vue();
```

-----------------------------------------------
* 註冊到main.js
```js
import Vue from 'vue'
import App from './App'

//將檔案註冊到entry
import './bus';

new Vue({
  router,
  render: createElement => createElement(App),
}).$mount('#app')
```

-----------------------------------------------
* 建立一個alertMessage.vue元件。
* 在created撰寫元件實體化，利用$on，並傳入參數讓template有值可以渲染樣板。
```html
<!-- alertMessage.vue -->
<div class="message-alert">
    <div
        class="alert alert-dismissible"
        :class="'alert-'+item.status"
        v-for="(item,i) in messages" :key="i">
        {{ item.message }}
        <button type="button" class="close" @click="removeMessage(i)">
            <span aria-hidden="true">&times;</span>
        </button>
    </div>
</div>
```
```js
export default{
    name: 'Navbar',
    data: function(){
        return{
            messages: []
        }
    },
    methods:{
        updateMessage: function(message, status){
            const timestamp = Math.floor(new Date() / 1000);
            this.messages.push({
                message,
                status,
                timestamp
            })
            this.removeMessageWithTiming(timestamp);
        },
        removeMessage: function(num){
            this.messages.splice(num, 1);
        },
        removeMessageWithTiming: function(timestamp){
            setTimeout(() => {
                this.messages.forEach((item, i) => {
                    if (item.timestamp === timestamp) {
                        this.messages.splice(i, 1);
                    }
                });
            }, 5000);
        }
    },
    created(){
        this.$bus.$on('message:push',(message, status = 'warning')=>{
            this.updateMessage(message, status);
        })
    }
}
```
```css
.message-alert {
    position: fixed;
    max-width: 50%;
    top: 56px;
    right: 20px;
    z-index: 1100;
}
```

-----------------------------------------------
* 在api事件處理完成後發送。
```js
//products.vue
export default {
    methods: {
        removeProduct: async function(){
            const api = `${process.env.API_URL}/api/${process.env.CUSTOM_PATH}/admin/product/${this.tempProduct.id}`;
            try {
                const res = await this.axios.delete(api);
                if(res.data.success){
                    //若api回傳成功訊息
                    this.$bus.$emit('message:push',res.data.message,'success');
                }
            } catch (error) {
                console.error('API出錯', error);
            }
        },
    }
};
```
