---
title: Vue3關注點分離實作
date: 2024-12-03
cover: "img-cover-vue3.png"
tags: ["Vue3"]
---
## 傳統javascript
使用傳統JavaScript實作Vue元件生成按綁定刪除事件
```html
<ul class="list"></ul>
<input type="text">
<button>新增</button>
```
```js
const component = {
  data:[ "蘋果","香蕉","鳳梨" ],
  showData(){
    let list = document.querySelector(".list");
    let str = "";
    this.data.forEach((item,id) => {
      str += `<li>${item}
        <button type="button" class="btn" data-num="${id}">刪除</button>
      </li>`
    })
    list.innerHTML = str;
    let btns = document.querySelectorAll(".btn");
    btns.forEach((item)=>{
      //使用箭頭函數可以，讓this指向外層
      item.addEventListener("click",(event)=>{
        this.removeData(event.target.dataset.num);
      })
    })
  },
  removeData(id){
    this.data.splice(id, 1);
    this.showData();
  },
  initData(){
    this.showData();
  }
}
component.initData();
```