---
title: React 課程(18)：在 React 使用 Bootstrap Modal
date: 2026-06-18
tags: ["React"]
cover: "img-cover-react.png"
---
## 使用Bootstrap5的Modal元件
```js
const {useState, useEffect} = React;

//1.先定義變數
let myModal;

const App = () => {

    const openModal = () => {
        myModal.show();
    }

    //3.建立Bootstrap元件
    useEffect(() => {
        myModal = new bootstrap.Modal('#myModal');
    })

    //2.元件渲染
    return(
        <>
            <button type="button" className="btn btn-primary" id="showModalBtn" onClick={openModal}>打開彈窗</button>

            <div className="modal fade" id="myModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel">Modal title</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            ...
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" className="btn btn-primary">Save changes</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
```

-----------------------------------------------
## 將id改成Ref
* 如果不希望標籤因為資料更新就重新渲染，可以改用useRef去定義。
```js
const {useState, useEffect, useRef} = React;

const App = () => {

    //定義Ref
    const btnRef = useRef(null);
    const modalRef = useRef(null);

    useEffect(() => {

        //先綁定元素
        const modalElement = modalRef.current;

        if(modalElement){

            //再實體化Bootstrap
            modalRef.current = new bootstrap.Modal(modalElement);

        }
    })

    //打開 Modal
    const openModal = () => {
        modalRef.current.show();
    }

    return(
        <>
            {/* 將Ref綁定標籤 */}
            <button type="button" className="btn btn-primary" ref={btnRef} onClick={openModal}>打開彈窗</button>

            {/* 將Ref綁定標籤 */}
            <div className="modal fade" ref={modalRef} tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel">Modal title</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            ...
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" className="btn btn-primary">Save changes</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
```