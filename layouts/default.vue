<template>
  <v-app class="bg-transparent">
    <!-- Navigation Bar -->
    <v-app-bar
      flat
      color="transparent"
      theme="dark"
      class="glass px-4"
      height="90"
      fixed
    >
      <v-container class="d-flex align-center py-0">
        <v-app-bar-title class="d-flex align-center cursor-pointer" @click="$router.push('/')">
            <div class="d-flex align-center position-relative group">
                <div class="absolute inset-0 bg-sky-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <v-icon icon="mdi-soccer" size="32" color="sky-400" class="mr-3 animate-spin-slow duration-[10s]"></v-icon>
                <div class="d-flex flex-column" style="line-height: 0.9;">
                    <span class="text-h4 font-weight-black text-white tracking-[0.2em] font-number" style="letter-spacing: 0.15em !important;">PORT</span>
                    <span class="text-subtitle-2 font-weight-bold text-gradient tracking-[0.35em] ml-1">FOLIO</span>
                </div>
            </div>
        </v-app-bar-title>

        <v-spacer></v-spacer>

        <!-- Desktop Navigation -->
        <div class="d-none d-md-flex align-center gap-4">
          <v-btn variant="text" to="/home" class="text-capitalize text-body-1" color="white">หน้าหลัก</v-btn>
          <v-btn variant="text" to="/portfolio" class="text-capitalize text-body-1" color="white">ผลงาน</v-btn>
          <v-btn variant="text" to="/about" class="text-capitalize text-body-1" color="white">เกี่ยวกับฉัน</v-btn>
          <v-btn v-if="!isAdmin" variant="outlined" to="/admin/login" class="text-capitalize text-body-1 mr-2 button-glow" color="amber-accent-2">เข้าสู่ระบบผู้ดูแล</v-btn>
          <v-btn v-if="isAdmin" variant="text" to="/admin" class="text-capitalize text-body-1" color="red-accent-2">แดชบอร์ด</v-btn>
           <v-btn variant="flat" to="/contact" color="green-darken-1" class="text-capitalize font-weight-bold ml-2 rounded-pill px-6 button-glow">
            ติดต่อฉัน
          </v-btn>
        </div>

        <!-- Mobile Menu Icon -->
        <v-app-bar-nav-icon class="d-md-none text-white" @click="drawer = !drawer"></v-app-bar-nav-icon>
      </v-container>
    </v-app-bar>

    <!-- Mobile Navigation Drawer -->
    <v-navigation-drawer
      v-model="drawer"
      location="right"
      temporary
      class="glass-card"
    >
        <v-list class="py-4 bg-transparent">
        <v-list-item to="/home" title="หน้าหลัก" prepend-icon="mdi-home" class="mb-2 text-white"></v-list-item>
        <v-list-item to="/portfolio" title="ผลงาน" prepend-icon="mdi-trophy" class="mb-2 text-white"></v-list-item>
        <v-list-item to="/about" title="เกี่ยวกับฉัน" prepend-icon="mdi-account" class="mb-2 text-white"></v-list-item>
        <v-list-item v-if="!isAdmin" to="/admin/login" title="เข้าสู่ระบบผู้ดูแล" prepend-icon="mdi-login" class="mb-2 text-amber-accent-2"></v-list-item>
        <v-list-item v-if="isAdmin" to="/admin" title="แดชบอร์ด" prepend-icon="mdi-shield-crown" class="mb-2 text-red-accent-2"></v-list-item>
        <div class="px-4 mt-4">
            <v-btn block to="/contact" color="green-darken-1" class="text-capitalize font-weight-bold rounded-lg button-glow" @click="drawer = false">ติดต่อฉัน</v-btn>
        </div>
      </v-list>
    </v-navigation-drawer>

    <!-- Main Content -->
    <v-main>
       <!-- Background Elements -->
       <div class="background-blobs">
            <div class="blob blob-1"></div>
            <div class="blob blob-2"></div>
            <div class="blob blob-3"></div>
       </div>

        <slot />
    </v-main>
  </v-app>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const drawer = ref(false)
const isAdmin = ref(false)

onMounted(() => {
    const token = localStorage.getItem('auth_token')
    if (token && token !== 'dummy-visitor-token') {
        isAdmin.value = true
    }
})
</script>

<style scoped>
.bg-transparent {
    background-color: transparent !important;
}

.gap-4 {
    gap: 16px;
}

/* Background Blobs for specific layout aesthetics */
.background-blobs {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    pointer-events: none;
    overflow: hidden;
}

.blob {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    opacity: 0.3;
    animation: drift 20s infinite alternate;
}

.blob-1 {
    top: -10%;
    left: -10%;
    width: 600px;
    height: 600px;
    background: #0369a1; /* Sky 700 */
    animation-delay: 0s;
}

.blob-2 {
    bottom: -10%;
    right: -10%;
    width: 700px;
    height: 700px;
    background: #1e3a8a; /* Blue 900 */
    animation-delay: -5s;
}

.blob-3 {
    top: 30%;
    left: 30%;
    width: 500px;
    height: 500px;
    background: #f59e0b; /* Amber 500 */
    opacity: 0.15;
    animation-delay: -10s;
}

@keyframes drift {
    0% { transform: translate(0, 0) scale(1); }
    100% { transform: translate(30px, 50px) scale(1.1); }
}

:deep(.v-main) {
    position: relative;
    z-index: 1;
}
</style>