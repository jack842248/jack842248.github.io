---
title: Vue3 input表單常用修飾符
date: 2026-01-22
cover: "img-cover-vue3.png"
tags: ["Vue3"]
---
## 事件修飾符
1. 當按鈕包覆在form底下又沒有定義`type`型別的時候預設會是`submit`
2. 按下`submit`之後頁面會跳轉，如果要取消就可以加上`事件修飾符`如下：

```vue
<template>
  <form action="" @submit.prevent="submitForm">
      <input type="text" placeholder="測試輸入框">
      <button >送出表單</button>
  </form>
</template>

<script setup>
const submitForm = () => {
    console.log('表單已送出');
};
</script>
```
### 延伸：
如果想要在`form`表單內使用`enter`鍵當作送出，不用再加上`@keydown.enter`，因為`form`裡的`input`預設就是`enter`按鈕送出
```vue
<template>
  <form action="" @submit.prevent="submitForm">
      <input type="text"/>
  </form>
</template>

<script setup>
const submitForm = () => {
    console.log('表單已送出');
};
</script>
```

-----------------------------------------------
## 按鍵修飾符
可以針對鍵盤上的某一個按件鍵進行綁定

```vue
<template>
  <input type="text" placeholder="測試輸入框" @keydown.enter="handleEnter"/>
</template>

<script setup>
const handleEnter = () => {
  console.log('你按下了Enter鍵');
};
</script>
```

-----------------------------------------------
## 延遲
當輸入框在做驗證綁定時，有時不希望每輸入一個值就馬上被驗證
此時可以在`v-model`後方加上`.lazy`，這樣就可以在離開該`input`時才同步

```vue
<template>
  <input type="text" v-model.lazy="messageText">
  {{ messageText }}
</template>

<script setup>
import { ref } from 'vue';
const messageText = ref("");
</script>
```

-----------------------------------------------
## 去掉首尾多餘空白
為避免使用者前後多加上`空白`而被當作字元，可以使用`.trim`來做處理

```vue
<template>
  <input type="text" v-model.trim="messageText">
  {{ messageText }}
</template>

<script setup>
import { ref } from 'vue';
const messageText = ref("");
</script>
```

-----------------------------------------------
## 強制number型別
在`input`裡輸入的任何值預設都是`字串`，`.number`可以直接將`數字`轉型成`number`

```vue
<template>
  <input type="text" v-model.number="messageText">
  {{ messageText }}
  {{ typeof messageText }}
</template>

<script setup>
import { ref } from 'vue';
const messageText = ref("");
</script>
```