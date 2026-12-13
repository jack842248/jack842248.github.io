---
title: React 課程(07)：用 Axios 寫 API
date: 2026-06-07
tags: ["React"]
cover: "img-cover-react.png"
---
## 取得相同資料寫法
* then.catch串接法
```js
axios.get("https://randomuser.me/api")
	.then((res) => {
		const { seed } = res.data.info;
		console.log(res);
		return axios.get(`https://randomuser.me/api?seed=${seed}`)
	})
	.then((res)=>{
		console.log(res);
	})
	.catch((err)=>{
		console.log(err);
	})
```

-----------------------------------------------
* 立即函式＋async await寫法
```js
(async () => {
	const res = await axios.get("https://randomuser.me/api");
	console.log(res);
	const { seed } = res.data.info;
	const res2 = await axios.get(`https://randomuser.me/api?seed=${seed}`);
	console.log(res2);
})();
```

-----------------------------------------------
## async function 
* async function 本身就是一個Promise
* 當還沒有接收到回傳時，處於pending狀態
* await 運算子，他的後方需要加入的是Promise

```js
const getUserData = async () => {
	try{
		const res = await axios.get("https://randomuser.me/api");
		return res;
	}catch(err){
		throw err
	}
}

getUserData()
	.then((res)=>{
		console.log('成功',res);
	})
	.catch((err)=>{
		console.log('失敗',err);
	})
```

