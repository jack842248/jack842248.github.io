---
title: React 課程(19)：完整製作 Unsplash 圖片搜尋
date: 2026-06-19
tags: ["React"]
cover: "img-cover-react.png"
---
## 完整製作Unsplash圖片搜尋
```js
const { useState, useEffect, useRef } = React;
const apiUrl = "https://api.unsplash.com/search/photos/?client_id="
const accessKey = "7IBMX4IW8A04rEStsHVVTgqs4SK5_nZoiS3t4HVY420"

const App = () => {
	
	//取得的圖片資料
	const [ imageData, setImageData ] = useState([]);

	//讓input即時顯示輸入值
	const [ inputValue, setInputValue ] = useState("men");

	//要送給api的搜尋值
	const [ searchText, setSearchText ] = useState("men");

	//剩餘搜尋次數
	const [ searchRemaining, setSearchRemaining ] = useState(50);

	//讀取效果
	const [ isLoading, setIsLoading ] = useState(false);

	//點擊時取該圖片
	const [ photoUrl, setPhotoUrl ] = useState("");

	//綁定DOM元素
	const modalRef = useRef(null);

	//實體化Modal
	const myModal = useRef(null);

	//綁定DOM元素
	const isLoadingRef = useRef(false);

	//當前頁數(滾動到底部後+1)
    const currentPage = useRef(1);

	//圖片列表高度
	const listRef = useRef(null);

	//點擊搜尋送出
	const handleSearch = (e) => {
		e.preventDefault();

		//送出搜尋時，將input裡的值帶出去
		setSearchText(inputValue);

		//新的搜尋從第一頁開始
		currentPage.current = 1;

		//清除舊資料
		setImageData([]);
	}


	const getPhotos = async(page = 1, isNew = true) => {

		//如果input裡面沒有值就不搜尋
		if(!inputValue){
			return;
		}
		try {

			//讀取效果打開
            isLoadingRef.current = true;

			//第二層綁只連續送出機制
			setIsLoading(true);

			const res = await axios.get(`${apiUrl}${accessKey}&query=${searchText}&page=${page}`);

			//取得搜尋剩餘次數
			setSearchRemaining(res.headers["x-ratelimit-remaining"])

			//判斷是否是新搜尋
			setImageData((prev) => {
				if(isNew){

					//新資料直接覆蓋
					return [...res.data.results];

				}else{

					//舊資料＋新資料
					return [...prev,...res.data.results];

				}
			});

			currentPage.current = page;

            setTimeout(() => {
                isLoadingRef.current = false;
				setIsLoading(false);
            },500)

		} catch (error) {
			console.log(error);
		} 
	}

	const getSinglePhoto = async(id) => {
		const api = 'https://api.unsplash.com/photos/';
		try {
			const res = await axios.get(`${api}${id}?client_id=${accessKey}`);
			setPhotoUrl(res.data.urls.regular);
			myModal.current.show();
		} catch (error) {
			console.log(error)
		}
	}

    useEffect(() => {
        getPhotos(1, true);
		const scrollEvent = () => {

            //視窗距離最頂部的距離
            // console.log('window.scrollY',window.scrollY);

            //要刷新的高度 = (卡片距離最頂部的高度 + 卡片本身的高度) - 瀏覽器高度(因為基準線是要在瀏覽器下方);
            const updateHeight = (listRef.current.offsetTop + listRef.current.offsetHeight) - window.innerHeight;

			//如果讀取時間結束，以及超過刷新的高度
			if(!isLoadingRef.current && window.scrollY > updateHeight){
				currentPage.current++;
				getPhotos(currentPage.current, false);
			}
        }
        window.addEventListener('scroll', scrollEvent);

		return () => window.removeEventListener('scroll', scrollEvent);

    },[searchText])

	useEffect(() => {
		const body = document.querySelector('body');
		if(isLoading){
			body.style.overflow = 'hidden';
		}else{
			body.style.overflow = 'auto';
		}
	},[isLoading])

	useEffect(() => {
		myModal.current = new bootstrap.Modal(modalRef.current);
	},[])

	return(
		<>
			<Loading isLoading={isLoading}/>
			<Modal modalRef={modalRef} photoUrl={photoUrl}/>
			<SearchBar setInputValue={setInputValue} inputValue={inputValue} handleSearch={handleSearch} getPhotos={getPhotos}/>
			<p>剩餘搜尋次數：{searchRemaining}</p>
			<hr/>
			<div className="row row-cols-2 g-3" ref={listRef}>
				{
					imageData.map((item) => {
						return(
							<div className="col" key={item.id}>
								<Card item={item} getSinglePhoto={getSinglePhoto}></Card>
							</div>
						)
					})
				}
			</div>
		</>
	)
}

const Loading = ({isLoading}) => {
	return(
		<div className="loading" style={{display: isLoading? 'flex': 'none'}}>
			<div className="spinner-border text-primary" role="status">
				<span className="visually-hidden">Loading...</span>
			</div>
		</div>
	)
}

const Modal = ({modalRef, photoUrl}) => {
	return(
		<div className="modal fade" ref={modalRef} tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
			<div className="modal-dialog">
				<img src={photoUrl} alt="" width="100%"/>
			</div>
		</div>
	)
}

const SearchBar = ({setInputValue, inputValue, handleSearch, getPhotos, text}) => {
	return (
		<form className="form-group" onSubmit={handleSearch}>
			<label htmlFor="search" className="form-label d-none">搜尋</label>
			<div className="input-group">
				<input
					id="search"
					type="text"
					className="form-control"
					onChange={(event)=>{setInputValue(event.target.value)}}
					value={inputValue}/>
				<button
					type="submit"
					className="btn btn-primary">搜尋
				</button>
			</div>
		</form>
	)
}

const Card = ({item, getSinglePhoto}) => {
	return(
		<div className="card" onClick={()=>{getSinglePhoto(item.id)}}>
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
```css
.img-object{
    object-fit: cover;
}

.loading{
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(255,255,255,0.25);
    z-index: 9999;
    backdrop-filter: blur(0.5);
    display: flex;
    justify-content: center;
    align-items: center;
}
```