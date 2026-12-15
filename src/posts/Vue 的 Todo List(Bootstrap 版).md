---
title: Vue 的 Todo List(Bootstrap 版)
date: 2021-06-03
tags: ['Vue2']
cover: 'img-cover-vue2.png'
---

## 建立完成的Bootstrap4初始版型

```html
<div
    id="app"
    class="container my-3">
    <div class="input-group mb-3">
        <div class="input-group-prepend">
            <span class="input-group-text">待辦事項</span>
        </div>
        <input
            class="form-control"
            type="text"
            placeholder="準備要做的任務" />
        <div class="input-group-append">
            <button
                class="btn btn-primary"
                type="button">
                新增
            </button>
        </div>
    </div>
    <div class="card text-center">
        <div class="card-header">
            <ul class="nav nav-tabs card-header-tabs">
                <li class="nav-item">
                    <a
                        class="nav-link active"
                        href="#">
                        全部
                    </a>
                </li>
                <li class="nav-item">
                    <a
                        class="nav-link"
                        href="#">
                        進行中
                    </a>
                </li>
                <li class="nav-item">
                    <a
                        class="nav-link"
                        href="#">
                        已完成
                    </a>
                </li>
            </ul>
        </div>
        <ul class="list-group list-group-flush text-left">
            <li
                class="list-group-item"
                v-for="item in filterTodo">
                <div class="d-flex">
                    <div class="form-check">
                        <input
                            class="form-check-input"
                            type="checkbox"
                            id="a1" />
                        <label
                            class="form-check-label"
                            :for="item.id">
                            待辦事項一
                        </label>
                    </div>
                    <button
                        class="close ml-auto"
                        type="button">
                        <span>&times;</span>
                    </button>
                </div>
                <input
                    class="form-control"
                    type="text" />
            </li>
        </ul>
        <div class="card-footer d-flex justify-content-between">
            <span>還有X筆任務未完成</span>
            <a href="#">清除所有任務</a>
        </div>
    </div>
</div>
```

---

## 撰寫Vue.js後的HTML程式碼

```html
<div
    id="app"
    class="container my-3">
    <div class="input-group mb-3">
        <div class="input-group-prepend">
            <span class="input-group-text">待辦事項</span>
        </div>
        <input
            class="form-control"
            type="text"
            placeholder="準備要做的任務"
            v-model="newTodo" />
        <div class="input-group-append">
            <button
                class="btn btn-primary"
                type="button"
                @click="addTodo">
                新增
            </button>
        </div>
    </div>
    <div class="card text-center">
        <div class="card-header">
            <ul class="nav nav-tabs card-header-tabs">
                <li class="nav-item">
                    <a
                        class="nav-link"
                        href="#"
                        :class="{'active':visibility == 'all'}"
                        @click="visibility='all'">
                        全部
                    </a>
                </li>
                <li class="nav-item">
                    <a
                        class="nav-link"
                        href="#"
                        :class="{'active':visibility == 'active'}"
                        @click="visibility='active'">
                        進行中
                    </a>
                </li>
                <li class="nav-item">
                    <a
                        class="nav-link"
                        href="#"
                        :class="{'active':visibility == 'completed'}"
                        @click="visibility='completed'">
                        已完成
                    </a>
                </li>
            </ul>
        </div>
        <ul class="list-group list-group-flush text-left">
            <li
                class="list-group-item"
                v-for="item in filterTodo"
                @dblclick="editTodo(item)">
                <div
                    class="d-flex"
                    v-if="item.id !== cacheTodo.id">
                    <div class="form-check">
                        <input
                            class="form-check-input"
                            type="checkbox"
                            :id="item.id"
                            v-model="item.completed"
                            @ketup.enter="addTodo" />
                        <label
                            class="form-check-label"
                            :for="item.id"
                            :class="{'completed':item.completed}">
                            {{ item.title }}
                        </label>
                    </div>
                    <button
                        class="close ml-auto"
                        type="button"
                        @click="removeTodo(item)">
                        <span>&times;</span>
                    </button>
                </div>
                <input
                    class="form-control"
                    type="text"
                    v-if="item.id === cacheTodo.id"
                    v-model="cacheTitle"
                    @keyup.esc="cancelEdit"
                    @keyup.enter="doneEdit(item)" />
            </li>
        </ul>
        <div class="card-footer d-flex justify-content-between">
            <span>還有{{doneNum.length}}筆任務未完成</span>
            <a
                href="#"
                @click="clearTodo">
                清除所有任務
            </a>
        </div>
    </div>
</div>
```

### 撰寫Vue.js後的JS程式碼：

```js
let app = new Vue({
    el: '#app',
    data: {
        newTodo: '',
        todos: [
            {
                id: '123',
                title: '任務一',
                completed: false,
            },
        ],
        visibility: 'all',
        cacheTodo: {},
        cacheTitle: '',
    },
    methods: {
        addTodo: function () {
            let value = this.newTodo.trim();
            let timestamp = Math.floor(Date.now());
            if (!value) {
                return;
            } else {
                this.todos.push({
                    id: timestamp,
                    title: value,
                    completed: false,
                });
                this.newTodo = '';
            }
        },
        removeTodo: function (todo) {
            let newIndex = '';
            let vm = this;
            vm.todos.forEach(function (item, key) {
                if (todo.id === item.id) {
                    newIndex = key;
                }
            });
            this.todos.splice(newIndex, 1);
        },
        editTodo: function (item) {
            this.cacheTodo = item;
            this.cacheTitle = item.title;
        },
        cancelEdit: function () {
            this.cacheTodo = {};
        },
        doneEdit: function (item) {
            item.title = this.cacheTitle;
            this.cacheTitle = '';
            this.cacheTodo = {};
        },
        clearTodo: function (item) {
            if (confirm('確認清除所有項目嗎?')) {
                this.todos = [];
            } else {
                return;
            }
        },
    },
    computed: {
        filterTodo: function () {
            if (this.visibility == 'all') {
                return this.todos;
            } else if (this.visibility == 'active') {
                let newTodos = [];
                this.todos.forEach(function (item) {
                    if (!item.completed) {
                        newTodos.push(item);
                    }
                });
                return newTodos;
            } else if (this.visibility == 'completed') {
                let newTodos = [];
                this.todos.forEach(function (item) {
                    if (item.completed) {
                        newTodos.push(item);
                    }
                });
                return newTodos;
            }
        },
        doneNum: function (item) {
            return this.todos.filter((item) => item.completed == false);
        },
    },
});
```

---

## 補充說明

[CodePen範例連結](https://codepen.io/jack842248/pen/mdOJNBB)
