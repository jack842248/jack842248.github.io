---
title: React 課程(24)：React Hook Form 元件化
date: 2026-06-24
tags: ["React"]
cover: "img-cover-react.png"
---
## React Hook Form元件化
```js
const {useForm} = ReactHookForm;

const Input = ({register, errors, id, labelText, type ,rule}) => {
	return(
		<div className="mb-3">
			<label htmlFor={id} className='form-label'>{labelText}</label>
			<input
				id={id}
				type={type}
				name={id}
				{...register(id,rule)}
				className={`form-control ${ errors[id] ? 'is-invalid' : '' }`}
			/>
			<div className="invalid-feedback">{errors?.[id]?.message}</div>
		</div>
	)
}


const App = () => {

    const {register, handleSubmit, formState: { errors }} = useForm({mode: 'onTouched'});

    const sendData = (data)=> {
		console.log(data);
    }

    return (
		<form onSubmit={handleSubmit(sendData)} >

			<Input
				register={register}
				errors={errors}
				id="username"
				labelText="使用者名稱"
				type="text"
				rule={{
					required:{
					value: true,
					message: 'username 欄位為必填'
					}
				}}
			/>
			<Input
				register={register}
				errors={errors}
				id="email"
				labelText="信箱"
				type="email"
				rule={{
					required:{
					value: true,
					message: 'email 欄位為必填',
					},
					pattern: {
					value: /^\S+@\S+$/i,
					message: 'email 格式不正確'
					}
				}}
			/>
			<Input
				register={register}
				errors={errors}
				id="tel"
				labelText="手機號碼"
				type="tel"
				rule={{
					required: {
					value: true,
					message: '手機號碼欄位為必填'
					},
					minLength: {
					value: 6,
					message: '手機號碼不少於 6 碼'
					},
					maxLength: {
					value: 12,
					message: '手機號碼不大於 12 碼'
					}
				}}
			/>
			<button type='submit' className='btn btn-primary'>送出</button>
		</form>
    );
};
```




-----------------------------------------------
## React Hook Form 驗證規則
* num 變數定義在元件外，資料更新不會被歸零。
* total 會因為資料更新而即時更新，因此也會馬上算出正確總價。
```js
const { useState, useEffect } = React;

let num = 0;
const App = () => {
	const [price, setPrice] = useState(0);
	const [qty, setQty] = useState(0);
	const total = price * qty;

	num++;
    console.log('更新' + num + '次');

	return (
		<>
			<p><input type="number" value={price} onChange={(e) => setPrice(parseInt(e.target.value))} /> 價錢：{price}</p>
			<p><input type="number" value={qty} onChange={(e) => setQty(parseInt(e.target.value))} /> 數量：{qty}</p>
			<p>總價：{total}</p>
		</>
	)
}
```