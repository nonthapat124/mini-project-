<template>
  <v-app id="dlayout" class="bg-transparent">
    <v-app-bar
        class="glass"
        color="transparent"
        flat
    >
        <v-app-bar-nav-icon @click="drawer = !drawer" color="white"></v-app-bar-nav-icon>
            <v-app-bar-title>
                <div class="d-flex align-center">
                    <v-icon icon="mdi-shield-crown" color="amber-300" class="mr-3"></v-icon>
                    <h3 class="text-h5 font-weight-bold text-white font-number">Admin Panel</h3>
                </div>
            </v-app-bar-title>
        </v-app-bar>

    <v-navigation-drawer
      v-model="drawer"
      permanent
      class="glass-card border-none"
      width="300"
      theme="dark"
      color="transparent"
    >
        <!--  -->
        <v-list class="mt-3 bg-transparent" nav>
            <div class="px-4 mb-6 mt-2">
                <div class="text-h6 font-weight-bold text-green-400">Main Menu</div>
            </div>

            <v-list-item
                active-color="green-400"
                to="/Admin"
                class="mb-2 rounded-lg"
            >
                <template v-slot:prepend>
                <v-icon icon="mdi-view-dashboard" class="mr-2"></v-icon>
                </template>
                <v-list-item-title class="font-weight-bold">
                    หน้าหลัก
                </v-list-item-title>
            </v-list-item>
            <v-list-item
                active-color="green-400"
                to="/Admin/candidate"
                class="mb-2 rounded-lg"
            >
                <template v-slot:prepend>
                <v-icon icon="mdi-account-group" class="mr-2"></v-icon>
                </template>
                <v-list-item-title class="font-weight-bold">
                    ข้อมูลผู้สมัคร
                </v-list-item-title>
            </v-list-item>
            <v-list-item
                active-color="green-400"
                to="/Admin/student"
                class="mb-2 rounded-lg"
            >
                <template v-slot:prepend>
                <v-icon icon="mdi-school" class="mr-2"></v-icon>
                </template>
                <v-list-item-title class="font-weight-bold">
                    ข้อมูลนักศึกษา
                </v-list-item-title>
            </v-list-item>
            <v-list-item
                active-color="green-400"
                to="/Admin/voteresult"
                class="mb-2 rounded-lg"
            >
                <template v-slot:prepend>
                <v-icon icon="mdi-chart-box" class="mr-2"></v-icon>
                </template>
                <v-list-item-title class="font-weight-bold">
                    ข้อมูลผลการเลือกตั้ง
                </v-list-item-title>
            </v-list-item>
            
            <v-divider class="my-4 border-green-500/30"></v-divider>

            <v-list-item
                color="red"
                @click="signout"
                class="mb-2 rounded-lg"
            >
                <template v-slot:prepend>
                <v-icon icon="mdi-logout" class="mr-2 text-red-400"></v-icon>
                </template>
                <v-list-item-title class="font-weight-bold text-red-400">
                    ออกจากระบบ
                </v-list-item-title>
            </v-list-item>
        </v-list>
    </v-navigation-drawer>

    <v-main class="bg-transparent">
        <v-container fluid class="pa-6">
            <slot />
        </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
  import { ref, onMounted } from 'vue'

  const drawer = ref(true)

  let loginUser = ref({})

  onMounted(()=>{
    const userStr = sessionStorage.getItem('loginUser')
    if (userStr) {
        try {
            loginUser.value = JSON.parse(userStr)
            console.log('Admin Layout: User loaded', loginUser.value)
        } catch (e) {
            console.error('Error parsing login user', e)
        }
    }
    
    // Simple check - in real app avoid client-side only auth checks for security
    if(loginUser.value?.userStatus !== 'Admin' && loginUser.value?.userStatus !== 'admin') {
        // navigateTo('/', {replace: true})
        // Commented out to allow previewing admin layout without login for now
    }
  })

  function signout() {
      localStorage.removeItem('auth_token')
      sessionStorage.clear()
      navigateTo('/', {replace: true})
  }
</script>

<style scoped>
.bg-transparent {
    background-color: transparent !important;
}
.border-none {
    border: none !important;
}
</style>