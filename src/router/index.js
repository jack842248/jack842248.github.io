import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
    history: createWebHashHistory(import.meta.env.BASE_URL),
    async scrollBehavior(to, from, savedPosition) {
        const listTop = window.history.state?.listTop
        const restoringList = to.name === 'list' && from.name === 'post' && listTop != null

        if (savedPosition || restoringList) {
            // out-in 轉場期間舊頁仍在畫面上，等新列表掛載後才有足夠高度。
            await to.meta.listReady
            if (router.currentRoute.value !== to) return false
            return savedPosition ?? { top: listTop, left: 0 }
        }

        if (from.name === 'list' && to.name === 'list' && !from.query.tag && !to.query.tag && to.query.q !== from.query.q) {
            return false
        }

        if (!from.name && to.name === 'list' && to.fullPath === '/list/1') {
            return { top: 0, left: 0 }
        }

        if (to.name === 'post' || (to.name === 'list' && (from.meta.showSidebar || to.query.tag || to.params.id !== '1'))) {
            return { top: document.querySelector('header').offsetHeight, left: 0 }
        }
    },
    routes: [
        {
            path: '/',
            redirect: '/list/1',
        },
        {
            path: '/list/:id',
            name: 'list',
            component: () => import('@/views/BlogList.vue'),
            meta: {
                showSidebar: true,
                showCarousel: true
            },
        },
        {
            path: '/post/:id',
            name: 'post',
            component: () => import('@/views/BlogPost.vue'),
            meta: {
                showSidebar: true,
                showCarousel: true
            },
        },
        {
            path: '/about',
            name: 'about',
            component: () => import('@/views/AboutView.vue'),
            meta: {
                showSidebar: false,
                showCarousel: true
            },
        },
        {
            path: '/login',
            name: 'login',
            component: () => import('@/views/LoginView.vue')
        },
        {
            path: '/project',
            name: 'project',
            component: () => import('@/views/ProjectList.vue'),
            meta: {
                requiresAuth: true,
                showSidebar: false,
                showCarousel: false
            },
            children:[
                {
                    path: '',
                    name: 'project-overview',
                    component: () => import('@/views/ProjectOverview.vue'),
                },
                {
                    path: 'yocue',
                    name: 'project-yocue',
                    component: () => import('@/views/YocueProject.vue'),
                },
                {
                    path: 'dprc',
                    name: 'project-dprc',
                    component: () => import('@/views/DprcProject.vue'),
                },
                {
                    path: 'tjcos',
                    name: 'project-tjcos',
                    component: () => import('@/views/TjcosProject.vue'),
                },
                {
                    path: 'king-shield',
                    name: 'project-king-shield',
                    component: () => import('@/views/KingShieldProject.vue'),
                },
                {
                    path: 'house579',
                    name: 'project-house579',
                    component: () => import('@/views/House579Project.vue'),
                },
                {
                    path: 'home-service',
                    name: 'project-home-service',
                    component: () => import('@/views/HomeServiceProject.vue'),
                },
                {
                    path: 'ciazhan',
                    name: 'project-ciazhan',
                    component: () => import('@/views/CiazhanProject.vue'),
                },
                {
                    path: 'kumon',
                    name: 'project-kumon',
                    component: () => import('@/views/KumonProject.vue'),
                },
                {
                    path: 'magic-abc',
                    name: 'project-magic-abc',
                    component: () => import('@/views/MagicAbcProject.vue'),
                },
                {
                    path: 'cycac',
                    name: 'project-cycac',
                    component: () => import('@/views/CycacProject.vue'),
                },
                {
                    path: 'digital-travel',
                    name: 'project-digital-travel',
                    component: () => import('@/views/DigitalTravelProject.vue'),
                },
                {
                    path: 'ikea',
                    name: 'project-ikea',
                    component: () => import('@/views/IkeaProject.vue'),
                },
            ]
        }
    ],
});

router.beforeEach((to, from, next) => {
    if (to.name === 'list' && from.name !== 'list') {
        to.meta.listReady = new Promise(resolve => { to.meta.onListMounted = resolve })
    }
    if (to.name === 'post') {
        to.meta.listTop = from.name === 'list' ? window.scrollY : from.meta.listTop
    }

    if (to.meta.requiresAuth) {
        const loggedIn = localStorage.getItem('loggedIn')
        if (loggedIn === 'true') next()
        else next({ name: 'login' })
    } else {
        next()
    }
})

export default router
