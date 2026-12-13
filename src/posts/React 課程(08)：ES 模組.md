---
title: React 課程(08)：ES 模組
date: 2026-06-08
tags: ["React"]
cover: "img-cover-react.png"
---
## 預設模組
* 每個檔案只能有一個預設匯出
```js
//apple.js
export default {
    name: '蘋果',
    sayApple(){
        return "呼叫"+ this.name
    }
}
```
匯入模組：
```html
<script type="module">
	import apple from './apple.js'
    console.log(apple); //object
	console.log(apple.name); //蘋果
	console.log(apple.sayApple()); //呼叫蘋果
</script>
```

-----------------------------------------------
## 具名模組
* 每個檔案能有多個具名匯出，例如，第三方框架、函式、套件很常使用具名定義「方法」。
```js
//apple.js
export const name = '蘋果';

export function sayApple() {
    return '呼叫' + name
}
```
匯入模組：
```html
<script type="module">
	import { name, sayApple } from './apple.js'
	console.log(name); //蘋果
	console.log(sayApple()); //呼叫蘋果
</script>
```

-----------------------------------------------
* 匯入全部模組：
```html
<script type="module">
	import * as all from './apple.js'
	console.log(all.name); //蘋果
	console.log(all.sayApple()); //呼叫蘋果
</script>
```

-----------------------------------------------
## sideEffect
* 單純「匯入一個模組來執行它的程式碼」，這種行為稱為 side effect（副作用）。
* 「副作用」指的是模組在被載入時，會自動執行內部程式，並對外部環境產生影響，例如：修改全域變數、註冊事件、初始化套件等。
```js
//jquery.js
(function(global){
    global.$ = 'jQuery';
})(window);
```
匯入模組：
```html
<script type="module">
	import './jquery.js'
	console.log($); //jQuery
</script>
```