<template>
    <div class="admin-login-page d-flex align-center justify-center h-screen w-100 position-relative overflow-hidden">
        <!-- Background Image -->
        <div class="bg-image"></div>
        <div class="bg-overlay"></div>
        
        <!-- Animated Particles/Effects (Optional) -->
        <div class="particles"></div>

        <!-- Top Marquee -->
        <div class="position-absolute top-0 left-0 w-100 z-10" style="background: transparent;">
            <div class="led-board-bezel border-t-0">
                <div class="led-display">
                    <div class="led-grid-overlay"></div>
                    <div class="marquee-wrapper overflow-hidden">
                        <div class="marquee-content d-flex gap-0">
                            <!-- Duplicate content for seamless loop -->
                            <div v-for="i in 2" :key="`top-${i}`" class="d-flex align-center">
                                <div v-for="club in footballClubs" :key="`top-${club.name}`" class="led-ad-item d-flex align-center justify-center px-8 py-2" :style="`border-left: 4px solid ${club.color}`">
                                    <div class="mr-4 led-glow" style="width: 45px; height: 45px;">
                                        <v-img :src="club.image" width="100%" height="100%" contain></v-img>
                                    </div>
                                    <span class="text-h4 font-weight-black text-white font-chakra text-uppercase led-text" :style="`text-shadow: 0 0 10px ${club.color}`">{{ club.name }}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Bottom Marquee -->
        <div class="position-absolute bottom-0 left-0 w-100 z-10" style="background: transparent;">
            <div class="led-board-bezel border-b-0">
                <div class="led-display">
                    <div class="led-grid-overlay"></div>
                    <div class="marquee-wrapper overflow-hidden">
                        <div class="marquee-content marquee-reverse d-flex gap-0">
                            <!-- Duplicate content for seamless loop -->
                            <div v-for="i in 2" :key="`bottom-${i}`" class="d-flex align-center">
                                <div v-for="club in footballClubs" :key="`bottom-${club.name}`" class="led-ad-item d-flex align-center justify-center px-8 py-2" :style="`border-left: 4px solid ${club.color}`">
                                    <div class="mr-4 led-glow" style="width: 45px; height: 45px;">
                                        <v-img :src="club.image" width="100%" height="100%" contain></v-img>
                                    </div>
                                    <span class="text-h4 font-weight-black text-white font-chakra text-uppercase led-text" :style="`text-shadow: 0 0 10px ${club.color}`">{{ club.name }}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <v-card 
            class="glass-card px-8 py-10 rounded-xl elevation-20 position-relative z-10" 
            :class="{'animate-shake': isShake}"
            width="600" 
            max-width="95%"
            style="border: 1px solid rgba(56, 189, 248, 0.3);"
        >
            <div class="text-center mb-8">
                <div class="d-inline-flex align-center justify-center mb-4 glass rounded-pill px-4 py-2" style="background: rgba(56, 189, 248, 0.2);">
                    <v-icon icon="mdi-shield-crown" color="amber-400" class="mr-2"></v-icon>
                    <span class="text-caption font-weight-bold text-uppercase tracking-widest text-white">ผู้ดูแลระบบ</span>
                </div>
                <h1 class="text-3xl font-weight-bold text-white mb-2 font-number italic">ยินดีต้อนรับกลับ</h1>
                <p class="text-grey-lighten-2 text-body-2">กรุณาลงชื่อเข้าใช้เพื่อเข้าสู่ระบบแดชบอร์ด</p>
            </div>

            <v-form @submit.prevent="handleLogin" v-model="valid">
                <v-text-field
                    v-model="username"
                    label="ชื่อผู้ใช้"
                    prepend-inner-icon="mdi-account"
                    variant="outlined"
                    bg-color="rgba(255,255,255,0.05)"
                    color="light-blue-accent-3"
                    class="mb-4"
                    rounded="lg"
                    :rules="[v => !!v || 'กรุณาระบุชื่อผู้ใช้']"
                ></v-text-field>

                <v-text-field
                    v-model="password"
                    label="รหัสผ่าน"
                    prepend-inner-icon="mdi-key-variant"
                    :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                    @click:append-inner="showPassword = !showPassword"
                    :type="showPassword ? 'text' : 'password'"
                    variant="outlined"
                    bg-color="rgba(255,255,255,0.05)"
                    color="light-blue-accent-3"
                    class="mb-6"
                    rounded="lg"
                    :rules="[v => !!v || 'กรุณาระบุรหัสผ่าน']"
                ></v-text-field>

                <v-btn
                    type="submit"
                    block
                    color="blue-darken-1"
                    size="large"
                    class="text-capitalize font-weight-bold rounded-lg button-glow text-h6"
                    :loading="loading"
                >
                    เข้าสู่ระบบ
                </v-btn>

                <div class="text-center mt-6">
                    <v-btn variant="text" color="light-blue-accent-2" to="/" prepend-icon="mdi-arrow-left" class="text-none">
                        กลับหน้าหลัก
                    </v-btn>
                </div>
            </v-form>

            <!-- Success Overlay -->
            <div v-if="isSuccess" class="success-overlay d-flex align-center justify-center flex-column">
                <v-icon icon="mdi-whistle" color="light-blue-accent-2" size="120" class="mb-6 animate-scale-bounce"></v-icon>
                <div class="text-h4 font-weight-bold text-light-blue-accent-2 mb-2 animate-fade-up text-uppercase tracking-widest font-number italic">MATCH STARTED</div>
                <div class="text-h6 text-white font-weight-light animate-fade-up delay-100">Entering the locker room...</div>
            </div>
        </v-card>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

definePageMeta({
  layout: 'blank'
})

const router = useRouter()

// Mock Data for Football Clubs Theme
const footballClubs = [
  { name: 'Liverpool', image: 'https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg', color: '#C8102E' },
  { name: 'Man Utd', image: 'https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg', color: '#DA291C' },
  { name: 'Real Madrid', image: 'https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg', color: '#FFFFFF' },
  { name: 'Barcelona', image: 'https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg', color: '#004D98' },
  { name: 'Arsenal', image: 'https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg', color: '#EF0107' },
  { name: 'Chelsea', image: 'https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg', color: '#034694' },
  { name: 'Man City', image: 'https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg', color: '#6CABDD' },
  { name: 'Bayern', image: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282017%29.svg', color: '#DC052D' },
  { name: 'Juventus', image: 'https://upload.wikimedia.org/wikipedia/commons/b/bc/Juventus_FC_2017_icon_%28black%29.svg', color: '#FFFFFF' },
  { name: 'PSG', image: 'https://upload.wikimedia.org/wikipedia/en/a/a7/Paris_Saint-Germain_F.C..svg', color: '#004170' },
]

const valid = ref(false)
const username = ref('')
const password = ref('')
const showPassword = ref(false)
const loading = ref(false)

const isShake = ref(false)
const isSuccess = ref(false)

const triggerShake = () => {
    isShake.value = true
    setTimeout(() => {
        isShake.value = false
    }, 500)
}

const handleLogin = async () => {
    if (!valid.value) {
        triggerShake()
        return
    }

    loading.value = true
    
    try {
        const response = await $fetch('/api/login', {
            method: 'POST',
            body: {
                username: username.value,
                password: password.value
            }
        })

        if (response) {
            localStorage.setItem('auth_token', response.token)
            // Also save basic user info if needed
            sessionStorage.setItem('loginUser', JSON.stringify({ 
                username: username.value, 
                userStatus: 'Admin' // Assuming response confirms admin, or we just set it for now
                // Ideally API returns user role
            }))
            
            isSuccess.value = true
            setTimeout(() => {
                router.push('/admin')
            }, 2000)
        }
    } catch (err) {
        console.error('Login error:', err)
        triggerShake()
    } finally {
        loading.value = false
    }
}
</script>

<style scoped>
/* Font Overrides */
.font-chakra {
    font-family: 'Chakra Petch', sans-serif !important;
}

/* LED Board Styling */
.led-board-bezel {
    background: #111;
    padding: 8px 0;
    box-shadow: 
        0 4px 15px rgba(0,0,0,0.8),
        inset 0 1px 3px rgba(255,255,255,0.2);
    border-top: 1px solid #333;
    border-bottom: 1px solid #333;
}
.led-board-bezel.border-t-0 { border-top: none; }
.led-board-bezel.border-b-0 { border-bottom: none; }

.led-display {
    background-color: #002244;
    position: relative;
    overflow: hidden;
    height: 80px;
    display: flex;
    align-items: center;
}

.led-grid-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: 
        linear-gradient(rgba(0,0,0,0.8) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0,0,0,0.8) 1px, transparent 1px);
    background-size: 3px 3px;
    z-index: 10;
    pointer-events: none;
    box-shadow: inset 0 0 30px rgba(0,0,0,0.9);
}

.led-ad-item {
    background-color: #002244;
    min-width: 300px;
    height: 100%;
    border-right: 1px solid #003366;
}

.led-text {
    letter-spacing: 2px;
    filter: contrast(1.5) brightness(1.2);
}

.led-glow {
    filter: drop-shadow(0 0 5px currentColor);
}

/* Marquee Animation */
.marquee-wrapper {
    width: 100%;
}
.marquee-content {
    display: flex;
    animation: marquee 25s linear infinite;
    white-space: nowrap;
}
.marquee-reverse {
    animation-direction: reverse;
}
@keyframes marquee {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
}

/* Shake Animation */
.animate-shake {
    animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
}

@keyframes shake {
    10%, 90% { transform: translate3d(-1px, 0, 0); }
    20%, 80% { transform: translate3d(2px, 0, 0); }
    30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
    40%, 60% { transform: translate3d(4px, 0, 0); }
}

.h-screen { height: 100vh; }
.w-100 { width: 100%; }
.position-relative { position: relative; }
.tracking-widest { letter-spacing: 0.1em; }
.text-3xl { font-size: 1.875rem; line-height: 2.25rem; }

.admin-login-page {
    position: relative;
    background-color: #0f172a; /* Slate 900 */
}

.bg-image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: url('https://images.unsplash.com/photo-1522778119026-d647f0565c6a?auto=format&fit=crop&w=1920&q=80'); /* Stadium at night */
    background-size: cover;
    background-position: center;
    z-index: 0;
}

.bg-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(to bottom, rgba(15, 23, 42, 0.8), rgba(30, 58, 138, 0.9)); /* Blue overlay */
    z-index: 1;
}

.glass-card {
    position: relative;
    z-index: 10;
    background: rgba(15, 23, 42, 0.85);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(56, 189, 248, 0.3);
}

:deep(.v-field__outline__start),
:deep(.v-field__outline__end),
:deep(.v-field__outline__notch) {
    border-color: rgba(56, 189, 248, 0.3) !important;
}

:deep(.v-field--focused .v-field__outline__start),
:deep(.v-field--focused .v-field__outline__end),
:deep(.v-field--focused .v-field__outline__notch) {
    border-color: #38bdf8 !important; /* Sky 400 */
}

/* Success Overlay */
.success-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(15, 23, 42, 0.95);
    z-index: 50;
    backdrop-filter: blur(20px);
    border-radius: inherit;
}

.animate-scale-bounce {
    animation: pulse-glow 1.5s infinite;
}

.animate-fade-up {
    animation: fadeUp 0.8s ease-out both;
}

.delay-100 {
    animation-delay: 0.2s;
}

@keyframes pulse-glow {
    0% { transform: scale(1); text-shadow: 0 0 0 rgba(56, 189, 248, 0); }
    50% { transform: scale(1.1); text-shadow: 0 0 20px rgba(56, 189, 248, 0.5); }
    100% { transform: scale(1); text-shadow: 0 0 0 rgba(56, 189, 248, 0); }
}

@keyframes fadeUp {
    0% { opacity: 0; transform: translateY(20px); }
    100% { opacity: 1; transform: translateY(0); }
}

:deep(.v-field__input),
:deep(.v-label),
:deep(.v-icon) {
    color: white !important;
}

.button-glow {
    box-shadow: 0 0 20px rgba(29, 78, 216, 0.5);
    transition: all 0.3s ease;
}

.button-glow:hover {
    box-shadow: 0 0 30px rgba(56, 189, 248, 0.8);
    transform: translateY(-2px);
}
</style>
