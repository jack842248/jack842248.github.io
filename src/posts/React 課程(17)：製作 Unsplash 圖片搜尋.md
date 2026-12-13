---
title: React 課程(17)：製作 Unsplash 圖片搜尋
date: 2026-06-17
tags: ["React"]
cover: "img-cover-react.png"
---
## 製作輸入框輸入關鍵字搜尋
* 前置: 申請Unsplash帳號，並取得API金鑰。
```js
const { useState, useEffect } = React;
const apiUrl = "https://api.unsplash.com/search/photos/?client_id="
const accessKey = "7IBMX4IW8A04rEStsHVVTgqs4SK5_nZoiS3t4HVY420"

const App = () => {
	
  	const [ imageData, setImageData ] = useState([]);
	const [ text, setText ] = useState("");

	const onInputChange = (e) => {
		setText(e.target.value);
	}

	const onSearchHandler = async() => {
		try {
			const res = await axios.get(`${apiUrl}${accessKey}&query=${text}`);
			setImageData(res.data.results);
		} catch (error) {
			console.log(error);
		}
	}

	return(
		<>
			<SearchBar onInputChange={onInputChange} onSearchHandler={onSearchHandler} text={text}></SearchBar>
			<hr/>
			<div className="row row-cols-2 g-3">
				{
					imageData.map((item) => {
						return(
							<div className="col" key={item.id}>
								<Card item={item}></Card>
							</div>
						)
					})
				}
			</div>
		</>
	)
}

const SearchBar = ({onInputChange, onSearchHandler, text}) => {
	return (
		<div className="form-group">
			<label htmlFor="search" className="form-label">搜尋</label>
      		<div className="input-group">
				<input
					id="search"
					type="text"
					className="form-control"
					value={text}
					onChange={onInputChange}
				/>
				<button
					type="button"
					className="btn btn-primary"
					onClick={onSearchHandler}>搜尋
				</button>
			</div>
		</div>
	)
}

const Card = ({item}) => {
	return(
		<div className="card">
			<img
				src={item.urls.regular}
				className="card-img-top img-object"
				height="400"
				width="100"
				alt="..."
			/>
		</div>
	)
}
```

-----------------------------------------------
## 進階優化：按下enter搜尋，滾動加載更多
* 當input輸入框使用「onKeyPress」event事件就能取得所按下的「鍵」。
```js
const { useState, useEffect } = React;
const apiUrl = "https://api.unsplash.com/search/photos/?client_id="
const accessKey = "7IBMX4IW8A04rEStsHVVTgqs4SK5_nZoiS3t4HVY420"

const App = () => {
	
  	const [imageData, setImageData] = useState([]);
	const [text, setText] = useState("");

	const onInputChange = (e) => {
		setText(e.target.value);
	}

	const onSearchHandler = async() => {
		try {
			const res = await axios.get(`${apiUrl}${accessKey}&query=${text}`);
			setImageData(res.data.results);
		} catch (error) {
			console.log(error);
		}
	}

	return(
		<>
			<SearchBar onInputChange={onInputChange} onSearchHandler={onSearchHandler} text={text}/>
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

const SearchBar = ({onInputChange, onSearchHandler, text}) => {
	return (
		<div className="form-group">
			<label htmlFor="search" className="form-label">搜尋</label>
      		<div className="input-group">
				<input
					id="search"
					type="text"
					className="form-control"
					value={text}
					onChange={onInputChange}
				/>
				<button
					type="button"
					className="btn btn-primary"
					onClick={onSearchHandler}>搜尋
				</button>
			</div>
		</div>
	)
}

const Card = ({item}) => {
	return(
		<div className="card">
			<img
				src={item.urls.regular}
				className="card-img-top img-object"
				height="400"
				width="100"
				alt="..."
			/>
		</div>
	)
}
```