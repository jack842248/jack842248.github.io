---
title: Vue2實作：導覽列離開頂部
date: 2026-03-03
cover: "img-cover-vue2.png"
tags: ["Vue2"]
---
## Bootstrap 4.6 + Vue2
```html
<nav
    class="fixed-top navbar navbar-expand-md py-3"
    :class="isScrolled?'navbar-light bg-gray-100':'navbar-dark'">
    <div class="container">
        <router-link
            to="/"
            class="navbar-brand">
            <img class="logo" src="/static/images/logo.png" alt="">
        </router-link>
        <button
            class="navbar-toggler"
            type="button"
            data-toggle="collapse"
            data-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse justify-content-end justify-content-xl-center" id="navbarNav">
            <ul class="navbar-nav ml-auto">
                <li class="nav-item active">
                    <router-link 
                        to="/"
                        class="nav-link">
                        耳環｜Earrings
                    </router-link>
                </li>
                <li class="nav-item">
                    <router-link 
                        to="/"
                        class="nav-link">
                        戒指｜Rings
                    </router-link>
                </li>
                <li class="nav-item">
                    <router-link 
                        to="/"
                        class="nav-link">
                        項鍊｜Necklace
                    </router-link>
                </li>
                <li class="nav-item">
                    <router-link 
                        to="/"
                        class="nav-link">
                        手鍊｜Bracelet
                    </router-link>
                </li>
            </ul>
            <nav class="ml-auto">
                <ul class="d-flex align-items-center list-unstyled m-0">
                    <li>
                        <router-link
                            to="/"
                            class="p-2">
                            <i class="text-main03 fas fa-user"></i>
                        </router-link>
                    </li>
                    <li>
                        <router-link
                            to="/"
                            class="p-2">
                            <i class="text-main03 fas fa-shopping-cart"></i>
                        </router-link>
                    </li>
                </ul>
            </nav>
        </div>
    </div>
</nav>
```
```js
export default{
  data: function(){
    return{
        isScrolled: false
    }
  },
  methods:{
    handleScroll: function(){
      if(document.documentElement.scrollTop > 0){
        this.isScrolled = true
      }else{
        this.isScrolled = false
      }
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll);
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll);
  }
}
```