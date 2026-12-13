---
title: React 課程(23)：React Hook Form 驗證回饋
date: 2026-06-23
tags: ["React"]
cover: "img-cover-react.png"
---
## React Hook Form 搭配 BS5 做出驗證回饋效果
* 使用 useForm 裡的 formState: { errors } 監控表單有無錯誤。
* 在 register 的第二個參數地方加上 { required: true } ，讓表單規則為必填。
* 加入 mode: 'onTouched' 可以讓輸入完成後馬上進行驗證。
* 直接利用 errors 去取相對的值，判斷是否要加上 is-invalid 樣式。
* 利用 BS5 表單驗證規則 is-invalid 與 invalid-feedback 的關聯性。
```js
const {useForm} = ReactHookForm;

const App = () => {

    const {register, handleSubmit, formState:{ errors }} = useForm({ mode: 'onTouched' });

    const sendData = (data) => {
		//表單送出的值
      	console.log(data);
    }

    return (
		<form onSubmit={handleSubmit(sendData)} >
			<div className="mb-3">
				<label htmlFor='username' className='form-label'>姓名</label>
				<input
					id='username'
					type='text'
					name="username"
					defaultValue=""
					{...register('username',{ required: true })}
					className={`form-control ${ errors.username ? 'is-invalid' : '' }`}
				/>
				<div className="invalid-feedback">此欄位為必填</div>
			</div>

			<div className="mb-3">
				<div className="form-check">
					<input
						className={`form-check-input ${ errors['favorite-fruits'] ? 'is-invalid' : '' }`}
						name="favorite-fruits"
						{...register('favorite-fruits',{ required: true })}
						type="checkbox"
						value="apple"
						id="apple"
					/>
					<label className="form-check-label" htmlFor="apple">蘋果</label>
				</div>

				<div className="form-check">
					<input
						className={`form-check-input ${ errors['favorite-fruits'] ? 'is-invalid' : '' }`}
						name="favorite-fruits"
						{...register('favorite-fruits',{ required: true })}
						type="checkbox"
						value="banana"
						id="banana"
					/>
					<label className="form-check-label" htmlFor="banana">香蕉</label>
				</div>

				<div className="form-check">
					<input
						className={`form-check-input ${ errors['favorite-fruits'] ? 'is-invalid' : '' }`}
						name="favorite-fruits"
						{...register('favorite-fruits',{ required: true })}
						type="checkbox"
						value="pineapple"
						id="pineapple"
					/>
					<label className="form-check-label" htmlFor="pineapple">鳳梨</label>
					<div className="invalid-feedback">此欄位為必填</div>
				</div>
			</div>
			<button type='submit' className='btn btn-primary'>送出</button>
		</form>
    );
};
```

-----------------------------------------------
## React Hook Form 驗證規則
```js
const {useForm} = ReactHookForm;

const App = () => {

    const {register, handleSubmit, formState: { errors }} = useForm({ mode: 'onTouched' });

    const sendData = (data)=> {
		//表單送出的值
		console.log(data);
    }

    return (
		<form onSubmit={handleSubmit(sendData)} >
			<div className="mb-3">
				<label htmlFor='username' className='form-label'>使用者名稱</label>
				<input
					id='username'
					type='email'
					name="username"
					defaultValue=""
					{...register('username',{
						required:{
							value: true,
							message: 'username 欄位為必填'
						}})
					}
					className={`form-control ${ errors.username ? 'is-invalid' : '' }`}
				/>
				<div className="invalid-feedback">{errors?.username?.message}</div>
			</div>

			<div className="mb-3">
				<label htmlFor='email' className='form-label'>信箱</label>
				<input
					id='email'
					type='email'
					name="email"
					defaultValue=""
					{...register('email',{
						required:{
							value: true,
							message: 'email 欄位為必填',
						},
						pattern: {
							value: /^\S+@\S+$/i,
							message: 'email 格式不正確'
						}})
					}
					className={`form-control ${ errors.email ? 'is-invalid' : '' }`}
				/>
				<div className="invalid-feedback">{errors?.email?.message}</div>
			</div>

			<div className="mb-3">
				<label htmlFor='tel' className='form-label'>手機號碼</label>
				<input
					id='tel'
					type='tel'
					name="tel"
					defaultValue=""
					{...register('tel',{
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
					})}
					className={`form-control ${ errors.tel ? 'is-invalid' : '' }`}
				/>
				<div className="invalid-feedback">{errors?.tel?.message}</div>
			</div>
			
			<button type='submit' className='btn btn-primary'>送出</button>
		</form>
    );
};
```