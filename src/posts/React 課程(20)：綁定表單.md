---
title: React 課程(20)：綁定表單
date: 2026-06-20
tags: ["React"]
cover: "img-cover-react.png"
---
## input
```js
const { useState } = React;

function App() {
	
	const [ inputValue, setInputValue ] = useState();
	
	return (
		<>
			<label htmlFor="username">使用者名稱</label>
			<input
				id="username"
				type="text"
				onChange={(e) => setInputValue(event.target.value)}/>
			<p>你輸入的：{inputValue}</p>
		</>
	)
}
```

-----------------------------------------------
## 單選select
```js
const { useState } = React;

function App() {

	const [ selectValue, setSelectValue ] = useState("");

	const fruits = ['蘋果','香蕉','鳳梨'];

	return (
		<>
			<select
				name="fruit"
				id="fruit"
				value={selectValue}
				onChange={(e) => setSelectValue(e.target.value)}>
				<option value="" disabled>-- 請選擇水果 --</option>
				{
					fruits.map((item,index) => {
						return(
							<option value={item} key={index}>{item}</option>
						)
					})
				}
				
			</select>
			<p>你選擇的：{selectValue}</p>
		</>
	)
}
```

-----------------------------------------------
## 多選select
* 按住 command + 左鍵 可選多值。
```js
const { useState } = React;
function App() {
	
	const [ selectValue, setSelectValue ] = useState([]);

	const handleSelect = (e) => {
		//將選擇的值，用map全部列出來
		setSelectValue([...e.target.selectedOptions].map((item) => item.value))
	}

	const fruits = ['蘋果','香蕉','鳳梨'];

	return (
		<>
			<select
				name="fruit"
				id="fruit"
				value={selectValue}
				multiple={true}
				onChange={handleSelect}>
				<option value="" disabled>-- 請選擇水果 --</option>
				{
					fruits.map((item,index) => {
						return(
							<option value={item} key={index}>{item}</option>
						)
					})
				}
				
			</select>
			<p>你選擇的：{selectValue}</p>
		</>
	)
}
```

-----------------------------------------------
## checkbox
```js
const { useState } = React;

function App() {
	
	const [ selectValue, setSelectValue ] = useState([]);

	const handleSelect = (event) => {
		//將選擇的值，用map全部列出來
		setSelectValue([...event.target.selectedOptions].map((item) => item.value))
	}

	const fruits = ['蘋果','香蕉','鳳梨'];

	return (
		<>
			<select
				name="fruit"
				id="fruit"
				value={selectValue}
				multiple={true}
				onChange={handleSelect}>
				<option value="" disabled>-- 請選擇水果 --</option>
				{
					fruits.map((item,index)=>{
						return(
							<option value={item} key={index}>{item}</option>
						)
					})
				}
				
			</select>
			<p>你選擇的：{selectValue}</p>
		</>
	)
}
```

-----------------------------------------------
## 單選checkbox
```js
const { useState } = React;

function App() {
	
	const [ check, setCheck ] = useState(false);

	return (
		<>
			<label htmlFor="isCheck">確認狀態</label>
			<input
				id="isCheck"
				type="checkbox"
				value={check}
				onChange={(e) => {setCheck(e.target.checked)}}/>
			<p>你選擇的：{check.toString()}</p>
		</>
	)
}
```

-----------------------------------------------
## 多選checkbox
```js
const { useState } = React;

function App() {
	
	const [ checkList, setCheckList ] = useState([]);

	const handleCheckList = (event) => {
		if(event.target.checked){
			setCheckList([...checkList,event.target.value])
		}else{
			setCheckList([...checkList].filter(item=>item !== event.target.value))
		}
	}

	return (
		<>
			<label htmlFor="checkList1">炒麵</label>
			<input id="checkList1" type="checkbox" name="like" value='炒麵' onChange={handleCheckList}/>
			<label htmlFor="checkList2">鍋燒意麵</label>
			<input id="checkList2" type="checkbox" name="like" value='鍋燒意麵' onChange={handleCheckList}/>
			<label htmlFor="checkList3">炸薯條</label>
			<input id="checkList3" type="checkbox" name="like" value='炸薯條' onChange={handleCheckList}/>
			<p>{checkList}</p>
		</>
	)
}
```

-----------------------------------------------
## form
```js
const { useState } = React;

const App = () => {
	
	const [formData, setFormData] = useState({
		username: '',
		password: '',
		isCheck: false
	});

	const handleChange = (e) => {

		const key = e.target.name;

		//checkbox與input共用所以：先判斷是點擊 checkbox ? true或false 還是 value
		const value = e.target.type == 'checkbox' ? e.target.checked : e.target.value ;

		setFormData({...formData, [key]: value})

	}

	const handleSubmit = (e) => {

		//取消表單預設跳轉事件
		e.preventDefault();

		//最後送出的值
		console.log(formData);
	}

	return (
		<form onSubmit={handleSubmit}>
			<div className="mb-3">
				<label htmlFor="username" className="form-label">使用者名稱</label>
				<input
					id="username"
					type="text"
					className="form-control"
					name="username"
					onChange={handleChange}
					value={formData.username}
				/>
			</div>
			<div className="mb-3">
				<label htmlFor="password" className="form-label">密碼</label>
				<input
					id="password"
					type="password"
					className="form-control"
					name="password"
					onChange={handleChange}
					value={formData.password}
				/>
			</div>
			<div className="mb-3">
				<label htmlFor="isCheck">確認狀態</label>
				<input
					id="isCheck"
					type="checkbox"
					name="isCheck"
					onChange={handleChange}
					value={formData.isCheck}
				/>
			</div>
			<button type="submit" className="btn btn-primary">送出</button>
		</form>
	)
}
```