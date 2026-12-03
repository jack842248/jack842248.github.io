import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
    history: createWebHashHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            redirect: '/list/1',
        },
        {
            path: '/list/:id',
            name: 'list',
            component: () => import('@/views/blog/BlogList.vue'),
            meta: {
                sidebar: true,
                carousel: true
            },
        },
        {
            path: '/post/:id',
            name: 'post',
            component: () => import('@/views/blog/BlogPost.vue'),
            meta: {
                sidebar: true,
                carousel: true
            },
        },
        {
            path: '/tags/:tag?',
            name: 'tags',
            component: () => import('@/views/blog/BlogTags.vue'),
            meta: {
                sidebar: false,
                carousel: true
            },
        },
        {
            path: '/about',
            name: 'about',
            component: () => import('@/views/AboutView.vue'),
            meta: {
                sidebar: false,
                carousel: true
            },
        },
        {
            path: '/login',
            name: 'login',
            component: () => import('@/views/LoginView.vue'),
            meta: {
                sidebar: false,
                carousel: false
            },
        },
        {
            path: '/project',
            component: () => import('@/views/projects/ProjectLayout.vue'),
            meta: {
                requiresAuth: true,
                sidebar: false,
                carousel: false
            },
            children:[
                {
                    path: '',
                    name: 'project-list',
                    component: () => import('@/views/projects/ProjectList.vue'),
                },
                {
                    path: 'yocue',
                    name: 'project-yocue',
                    component: () => import('@/views/projects/Yocue.vue'),
                },
                {
                    path: 'dprc',
                    name: 'project-dprc',
                    component: () => import('@/views/projects/Dprc.vue'),
                },
                {
                    path: 'tjcos',
                    name: 'project-tjcos',
                    component: () => import('@/views/projects/Tjcos.vue'),
                },
                {
                    path: 'king-shield',
                    name: 'project-king-shield',
                    component: () => import('@/views/projects/KingShield.vue'),
                },
                {
                    path: 'house579',
                    name: 'project-house579',
                    component: () => import('@/views/projects/House579.vue'),
                },
                {
                    path: 'home-service',
                    name: 'project-home-service',
                    component: () => import('@/views/projects/HomeService.vue'),
                },
                {
                    path: 'ciazhan',
                    name: 'project-ciazhan',
                    component: () => import('@/views/projects/Ciazhan.vue'),
                },
                {
                    path: 'kumon',
                    name: 'project-kumon',
                    component: () => import('@/views/projects/Kumon.vue'),
                },
                {
                    path: 'magic-abc',
                    name: 'project-magic-abc',
                    component: () => import('@/views/projects/MagicAbc.vue'),
                },
                {
                    path: 'cycac',
                    name: 'project-cycac',
                    component: () => import('@/views/projects/Cycac.vue'),
                },
                {
                    path: 'digital-travel',
                    name: 'project-digital-travel',
                    component: () => import('@/views/projects/DigitalTravel.vue'),
                },
                {
                    path: 'ikea',
                    name: 'project-ikea',
                    component: () => import('@/views/projects/Ikea.vue'),
                },
            ]
        }
    ],
});

router.beforeEach((to, from, next) => {
    if (to.meta.requiresAuth) {
        const loggedIn = localStorage.getItem('loggedIn')
        if (loggedIn === 'true') next()
        else next({ name: 'login' })
    } else {
        next()
    }
})

export default router
