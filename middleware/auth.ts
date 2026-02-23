export default defineNuxtRouteMiddleware((to, from) => {
    // In a real app, verify the token validity with the backend
    if (process.client) {
        const token = localStorage.getItem('auth_token')

        if (!token && to.path !== '/admin/login') {
            return navigateTo('/admin/login')
        }
    }
})
