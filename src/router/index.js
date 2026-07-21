import { createRouter,createWebHistory } from "vue-router";

import Layout from '@/views/layout.vue'
import LoginVue from '@/views/login.vue'
import ArticleCategoryVue from '@/views/article/ArticleCategory.vue'
import ArticleManageVue from '@/views/article/ArticleManage.vue'
import UserAvatarVue from '@/views/user/UserAvatar.vue'
import UserInfoVue from '@/views/user/UserInfo.vue'
import UserResetPasswordVue from '@/views/user/UserResetPassword.vue'
import component from "element-plus/es/components/tree-select/src/tree-select-option.mjs";
import ArticleDetailVue from '@/views/article/ArticleDetail.vue'
const routes = [
    {path: '/login',component:LoginVue},
    {path: '/',component:Layout,redirect:'/article/manage',children:[
        {path:'/article/category',component: ArticleCategoryVue},
        {path:'/article/manage',component: ArticleManageVue},
        {path:'/article/detail',component: ArticleDetailVue},
        {path:'/user/info',component: UserInfoVue},
        {path:'/user/avatar',component: UserAvatarVue},
        {path:'/user/resetPassword',component: UserResetPasswordVue}
    ]}
]
const router = createRouter({
    history:createWebHistory(),
    routes:routes
})

// 路由守卫：未登录时重定向到登录页
router.beforeEach((to, _from, next) => {
    const token = localStorage.getItem('token')
    if (to.path === '/login') {
        // 已登录用户访问登录页，重定向到首页
        if (token) {
            next('/')
        } else {
            next()
        }
    } else {
        // 未登录用户访问非登录页，重定向到登录页
        if (!token) {
            next('/login')
        } else {
            next()
        }
    }
})

export default router