---
title: React 課程(30)：useContext 跨元件資料
date: 2026-06-30
tags: ["React"]
cover: "img-cover-react.png"
---
## 建立跨元件 Provider
1. 引入React方法：createContext、useContext
2. 用 createContext 建立跨元件空間，通常會用一個名稱 xxxContext 的變數去接收。
3. 將建立的跨元件空間 UserContext.Provider 元件去包子元件。
4. 把要傳給全域的 useState 搬到外層。
5. 在標籤上使用 value 將參數丟入，這裡應傳入表達式，因此物件需要再包一層{}。
6. 子層取用方法使用 useContext(xxxContext) 。

```js
const {useState, useEffect, createContext, useContext} = React;

//建立共用元件空間
const UserContext = createContext({});
const LoginForm = () => {
    const {username, setUsername, setIsLogin} = useContext(UserContext);
    return (
        <>
            <label htmlFor="username">使用者名稱</label>
            <input type="text" id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="請輸入使用者名稱"
            />{username}
            {/* 點擊按鈕，切換成登入狀態 */}
            <button type="button" onClick={()=>{setIsLogin(true)}}>登入</button>
        </>
    )
}

const DeepComponent = () => {
    const {username} = useContext(UserContext);
    return(
        <p>這是一個深層元件{username}</p>
    )
}

const Greeting = () => {
    const { username } = useContext(UserContext);
    return(
        <>
            <p>{username} 你好, 歡迎登入</p>
            <DeepComponent/>
        </>
    )
}

const App = () => {
    const [username, setUsername] = useState('Jack');
    const [isLogin, setIsLogin] = useState(false);
    return (
        <>
            <UserContext.Provider value={{username, setUsername, setIsLogin}}>
                {
                    isLogin ? <Greeting /> : <LoginForm />
                }
            </UserContext.Provider>
        </>
    )
}
```

-----------------------------------------------
## 將 UserContext.Provider 建立成元件
* 原本結構： APP > LoginForm & Greeting > DeepComponent。
* 改變結構： APP > UserProvider > Dashboard > LoginForm & Greeting > DeepComponent。
```js
const {useState, useEffect, createContext, useContext} = React;

const UserContext = createContext({})

const LoginForm = () => {
    const { username, setUsername, setIsLogin } = useContext(UserContext);
    return (
        <>
            <label htmlFor="username">使用者名稱</label>
            <input type="text" id="username"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="請輸入使用者名稱"
            />{username}
            <button type="button" onClick={()=> setIsLogin(true)}>登入</button>
        </>
    )
}

const DeepComponent = () => {
    const {username} = useContext(UserContext);
    return(
        <p>這是一個深層元件{username}</p>
    )
}

const Greeting = () => {
    const { username } = useContext(UserContext);
    return(
        <>
            <p>{username} 你好, 歡迎登入</p>
            <DeepComponent/>
        </>
    ) 
}

const UserProvider = ({children}) => {
    const [username, setUsername] = useState('Jack');
    const [isLogin, setIsLogin] = useState(false);
    return (
        <UserContext.Provider value={{ username, setUsername, setIsLogin, isLogin }}>
            {children}
        </UserContext.Provider>
    )
}

const Dashboard = () => {
    const {isLogin} = useContext(UserContext);
    return(
        <>
            { isLogin ? <Greeting /> : <LoginForm /> }
        </>
    )
} 

const App = () => {
    return (
        <>
            <UserProvider>
                <Dashboard/>
            </UserProvider>
        </>
    )
}
```

-----------------------------------------------
## 跨元件資料結構
```text
src/
└── contexts/
    ├── UserContext.jsx
    ├── AuthContext.jsx
    └── CartContext.jsx
```
```js
<UserProvider>
   <App />
</UserProvider>
```
```js
export const UserContext = createContext();

export const UserProvider = ({children}) => {

    const [username, setUsername] = useState('');

    return (
        <UserContext.Provider value={{username, setUsername}}>
            {children}
        </UserContext.Provider>
    )

}
```