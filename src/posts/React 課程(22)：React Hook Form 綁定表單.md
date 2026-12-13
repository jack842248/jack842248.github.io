---
title: React 課程(22)：React Hook Form 綁定表單
date: 2026-06-22
tags: ["React"]
cover: "img-cover-react.png"
---
## 取得Form送出資料
* 匯入react-hook-form套件。
```js
<script src="https://cdn.jsdelivr.net/npm/react-hook-form@7.33.1/dist/index.umd.min.js"></script>
```
```js
const { useForm } = ReactHookForm;

function App(){

	//register和 handleSubmit 名詞是固定的不能更改
    const { register, handleSubmit } = useForm();

    const sendData = (data)=> {
      console.log(data); //{account: 'jack', password: '123456'}
    }

    return (
        <form onSubmit={handleSubmit(sendData)}>

			<div className="mb-3">
				<label htmlFor='account' className='form-label'>帳號</label>
				<input
					id='account'
					type='text'
					name="account"
					defaultValue="jack"
					{...register('account')}
					className='form-control'/>
			</div>

			<div className="mb-3">
				<label htmlFor='password' className='form-label'>密碼</label>
				<input
					id='password'
					type='password'
					name="password"
					defaultValue="123456"
					{...register('password')}
					className='form-control'/>
			</div>

			<button type='submit' className='btn btn-primary'>註冊</button>
        </form>
    );
};
```

-----------------------------------------------
## 取得checkbox的值並給預設值
```js
const { useForm } = ReactHookForm;

function App(){

	const { register, handleSubmit } = useForm({

		//預設值設定
		defaultValues:{
			fruits: "banana"
		}

	});

	const sendData = (data)=> {
		console.log(data); //fruits: "banana"
	}

	return (
		<form onSubmit={handleSubmit(sendData)} >
			<div className="btn-group" role="group">

				<input
					id="apple"
					type="radio"
					name="fruits"
					{...register('fruits')}
					className="btn-check"
					value="apple"/>
				<label className="btn btn-outline-primary" htmlFor="apple">蘋果</label>

				<input
					id="banana"
					type="radio"
					name="fruits"
					{...register('fruits')}
					className="btn-check"
					value="banana"/>
				<label className="btn btn-outline-primary" htmlFor="banana">香蕉</label>

				<input
					id="pineapple"
					type="radio"
					name="fruits"
					{...register('fruits')}
					className="btn-check"
					value="pineapple"/>
				<label className="btn btn-outline-primary" htmlFor="pineapple">鳳梨</label>

			</div>
			<button type='submit' className='btn btn-primary'>送出</button>
		</form>
	);
};
```

-----------------------------------------------
## 用watch監聽input的值
* 會影響父層。
1. 引入 register 在 input 將值寫入到引入 register 裡。
2. 表單送出事件直接交給 handleSubmit 方法 。
3. watch去 將 register 的值取出來並監聽。
4. 用setValue( 將什麼值, 寫入什麼值 )。
```js
const { useEffect } = React;
const { useForm } = ReactHookForm;

const App = () => {

    const {register, handleSubmit, watch, setValue} = useForm();

    const sendData = (data) => {
		//表單送出的值
      	console.log(data);
    }

	//勾選「同上」得到true或false
    const isSame = watch('same_address');
    const mailingAddress = watch('mailing_address');
    const registeredAddress = watch('registered_address');

    //在勾選同上時，將通訊地址寫入戶籍地址
    useEffect(() => {
		if (isSame) {
			//setValue(將什麼值，寫入什麼)
			setValue("registered_address", mailingAddress);
		}
    }, [isSame, mailingAddress]);

    //在取消同上的時候，清除輸入框裡的值
    useEffect(() => {
		if (!isSame) {
			setValue("mailing_address", '');
			setValue("registered_address", '');
		}
    }, [isSame]);

    return (
		<form action='' onSubmit={handleSubmit(sendData)} >

			<div className="mb-3">
				<label htmlFor='mailing_address' className='form-label'>通訊地址</label>
				<input
					id='mailing_address'
					type='text'
					name="mailing_address"
					defaultValue=""
					{...register('mailing_address')}
					className='form-control'
				/>
			</div>

			<div className="form-check form-check-inline mb-3">
				<input
					id="same_address"
					type="checkbox"
					className="form-check-input"
					{...register('same_address')}
					value="true"
				/>
				<label className="form-check-label" htmlFor="same_address">同上</label>
			</div>

			<div className="mb-3">
				<label htmlFor='registered_address' className='form-label'>戶籍地址</label>
				<input
					id='registered_address'
					type='text'
					name="registered_address"
					defaultValue=""
					{...register('registered_address')}
					className='form-control'
				/>
			</div>

			<button type='submit' className='btn btn-primary'>註冊</button>
		</form>
    );
};
```

-----------------------------------------------
## 用useWatch監聽input的值
* 不會影響父層。
```js
const {useForm, useWatch} = ReactHookForm;

const App = () => {

    const {register, handleSubmit, control} = useForm();

    const sendData = (data)=> {
		//表單送出的值
		console.log(data);
    }
    
    const watchForm = useWatch({control});

    return (
		<form onSubmit={handleSubmit(sendData)} >
			<div className="mb-3">
				<label htmlFor='mailing_address' className='form-label'>通訊地址</label>
				<input
					id='mailing_address'
					type='text'
					name="mailing_address"
					defaultValue=""
					{...register('mailing_address')}
					className='form-control'
				/>
			</div>

			<div className="form-check form-check-inline mb-3">
				<input
					id="same_address"
					type="checkbox"
					className="form-check-input"
					{...register('same_address')}
					value="true"
				/>
				<label className="form-check-label" htmlFor="same_address">同上</label>
			</div>

			<div className="mb-3">
				<label htmlFor='registered_address' className='form-label'>戶籍地址</label>
				<input
					id='registered_address'
					type='text'
					name="registered_address"
					defaultValue=""
					{...register('registered_address')}
					className='form-control'
				/>
			</div>
			<button type='submit' className='btn btn-primary'>註冊</button>
		</form>
    );
};
```