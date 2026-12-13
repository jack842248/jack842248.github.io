---
title: React 課程(15)：用 useEffect 控制非同步事件
date: 2026-06-15
tags: ["React"]
cover: "img-cover-react.png"
---
## useState物件資料傳給子元件
* 前置: 申請unsplash帳號，並取得api金鑰。
```js
const { useState, useEffect } = React;
const apiUrl = "https://api.unsplash.com/search/photos/?client_id=";
const accessKey = "7IBMX4IW8A04rEStsHVVTgqs4SK5_nZoiS3t4HVY420";

const App = () => {
	
	//設置輸入框文字
	const [ text, setText ] = useState("animal");

	//將輸入框值寫入
	const onSearchHandler = (e) => {
		setText(e.target.value);
	}

	useEffect(() => {

		//進行非同步抓取資料
		const getPhotos = async() => {
			const res = await axios.get(`${apiUrl}${accessKey}&query=${text}`);
			console.log(res);
		}

		getPhotos();
	},[])

	return(
		<div className="row">
			<div className="col">

				{/* 將寫入輸入框方法傳給子元件 */}
				<SearchBar onSearchHandler={onSearchHandler}></SearchBar>

				<hr/>
				{text}
			</div>
		</div>   
	)
}

const SearchBar = ({onSearchHandler}) => {
	return (
		<div className="form-group">
			<label htmlFor="search" className="form-label">搜尋</label>

			{/* 使用onChange去觸發方法 */}
			<input id="search" type="text" className="form-control" onChange={onSearchHandler}/>

		</div>
	)
}
```

-----------------------------------------------
## 當不加任何東西時
* 執行順序本身會排在return之後。
```js
useEffect(() => {
	const getPhotos = async() => {
		const res = await axios.get(`${apiUrl}${accessKey}&query=${text}`);
		console.log(res);
	}
	getPhotos();
})
```

-----------------------------------------------
## 當加上一個空陣列時
* return完之後僅執行一次，之後不再觸發。
```js
useEffect(() => {
	const getPhotos = async() => {
		const res = await axios.get(`${apiUrl}${accessKey}&query=${text}`);
		console.log(res);
	}
	getPhotos();
},[])
```

-----------------------------------------------
## 將某個函式或物件帶入時
* 若該函式或物件變動時就會觸發。
```js
useEffect(() => {
	const getPhotos = async() => {
		const res = await axios.get(`${apiUrl}${accessKey}&query=${text}`);
		console.log(res)
	}
	getPhotos();
},[onSearchHandler])
```

-----------------------------------------------
## 優化：將非同步函式改成立即函式
```js
useEffect(() => {
	(async() => {
		try{
			const res = await axios.get(`${apiUrl}${accessKey}&query=${text}`);
			console.log(res);
		}catch(err){
			console.log(err);
		}
	})();
},[])
```

-----------------------------------------------
## 優化：將非同步函式改成立即函式
```js
const { useState, useEffect } = React;
const apiUrl = "https://api.unsplash.com/search/photos/?client_id="
const accessKey = "7IBMX4IW8A04rEStsHVVTgqs4SK5_nZoiS3t4HVY420"

const App = () => {
	
  	const [imageData, setImageData] = useState([]);
	const [text, setText] = useState("animal");

	const onSearchHandler = (e) => {
		setText(e.target.value);
	}

	useEffect(() => {
		(async() => {
			try {
				const res = await axios.get(`${apiUrl}${accessKey}&query=${text}`);
				setImageData(res.data.results);
			} catch (error) {
				console.log(error);
			}
		})()
	},[])

	return(
		<>
			<SearchBar onSearchHandler={onSearchHandler}></SearchBar>
			<hr/>
			<div className="row row-cols-2 g-3">
				{
					imageData.map((item) => {
						return(
							<div className="col" key={item.id}>
								<Card item={item} ></Card>
							</div>
						)
					})
				}
			</div>
		</>
	)
}

const SearchBar = ({onSearchHandler}) => {
	return (
		<div className="form-group">
			<label htmlFor="search" className="form-label">搜尋</label>
			<input id="search" type="text" className="form-control" onChange={onSearchHandler}/>
		</div>
	)
}

const Card = ({item}) => {
	return(
		<div className="card">
			<img src={item.urls.regular} className="card-img-top img-object" height="400" width="100" alt="..."/>
		</div>
	)
}
```