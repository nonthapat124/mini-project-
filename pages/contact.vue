<template>
    <div class="contact-page min-h-screen position-relative overflow-hidden">
        <v-container class="py-24 position-relative z-10">
            <!-- Header Section -->
            <div class="text-center mb-16 animate-fade-in-up">
                <h1 class="text-5xl md:text-7xl font-weight-black mb-4 text-white font-chakra" style="text-shadow: 0 4px 15px rgba(0,0,0,0.8);">
                    ติดต่อ<span class="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300 ml-2">ฉัน</span>
                </h1>
                <p class="text-xl text-grey-lighten-2 max-w-2xl mx-auto">
                    พร้อมสำหรับการเซ็นสัญญา หรือพูดคุยแลกเปลี่ยนแท็คติกใหม่ๆ ส่งข้อความหาผมได้เลย!
                </p>
                <div class="w-24 h-2 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full mx-auto mt-6"></div>
            </div>

            <!-- Content Area -->
            <v-row class="mt-8">
                <!-- Contact Info Cards -->
                <v-col cols="12" md="8" lg="6" class="mx-auto animate-fade-in-up delay-100">
                    <div class="d-flex flex-column h-100 gap-6">
                        
                        <!-- Contact Card: Email -->
                        <div class="glass-card pa-6 rounded-xl hover-lift hover-glow transition-all duration-300 border-white-10 group position-relative overflow-hidden">
                            <div class="bg-gradient-to-br from-green-500/10 to-emerald-500/10 position-absolute w-100 h-100 top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div class="position-relative z-10 d-flex align-center gap-6">
                                <div class="icon-wrapper pa-4 rounded-circle glass bg-white/5 transition-transform duration-300 group-hover:scale-110 group-hover:bg-green-500/20">
                                    <v-icon icon="mdi-email" color="green-lighten-1" size="36"></v-icon>
                                </div>
                                <div>
                                    <h3 class="text-h6 font-weight-bold text-white mb-1">อีเมล</h3>
                                    <p class="text-body-1 text-grey-lighten-1 mb-0 font-weight-medium">contact@portfolio.com</p>
                                </div>
                            </div>
                        </div>

                        <!-- Contact Card: Phone -->
                        <div class="glass-card pa-6 rounded-xl hover-lift hover-glow transition-all duration-300 border-white-10 group position-relative overflow-hidden">
                            <div class="bg-gradient-to-br from-green-500/10 to-emerald-500/10 position-absolute w-100 h-100 top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div class="position-relative z-10 d-flex align-center gap-6">
                                <div class="icon-wrapper pa-4 rounded-circle glass bg-white/5 transition-transform duration-300 group-hover:scale-110 group-hover:bg-green-500/20">
                                    <v-icon icon="mdi-phone" color="green-lighten-1" size="36"></v-icon>
                                </div>
                                <div>
                                    <h3 class="text-h6 font-weight-bold text-white mb-1">เบอร์โทรศัพท์</h3>
                                    <p class="text-body-1 text-grey-lighten-1 mb-0 font-weight-medium">+66 12 345 6789</p>
                                </div>
                            </div>
                        </div>

                        <!-- Contact Card: Social -->
                        <div class="glass-card pa-6 rounded-xl hover-lift hover-glow transition-all duration-300 border-white-10 group position-relative overflow-hidden">
                            <div class="bg-gradient-to-br from-green-500/10 to-emerald-500/10 position-absolute w-100 h-100 top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div class="position-relative z-10">
                                <h3 class="text-h6 font-weight-bold text-white mb-4">ช่องทางติดตาม (Socials)</h3>
                                <div class="d-flex gap-4">
                                    <v-btn icon="mdi-facebook" variant="tonal" color="blue-lighten-2" class="social-btn glass hover-lift" size="large"></v-btn>
                                    <v-btn icon="mdi-instagram" variant="tonal" color="pink-lighten-2" class="social-btn glass hover-lift" size="large"></v-btn>
                                    <v-btn icon="mdi-twitter" variant="tonal" color="light-blue-lighten-2" class="social-btn glass hover-lift" size="large"></v-btn>
                                    <v-btn icon="mdi-linkedin" variant="tonal" color="blue-darken-1" class="social-btn glass hover-lift" size="large"></v-btn>
                                </div>
                            </div>
                        </div>

                    </div>
                </v-col>
            </v-row>
            
        </v-container>

        <v-snackbar v-model="showSuccess" color="green-darken-2" location="top" timeout="3000">
            <div class="d-flex align-center font-weight-bold text-white">
                <v-icon icon="mdi-check-circle" class="mr-2"></v-icon>
                ส่งข้อความสำเร็จ! จะรีบติดต่อกลับโดยเร็วที่สุดครับ
            </div>
            <template v-slot:actions>
                <v-btn variant="text" @click="showSuccess = false">ปิด</v-btn>
            </template>
        </v-snackbar>
    </div>
</template>

<script setup>
import { ref } from 'vue'

const showSuccess = ref(false)

</script>

<style scoped>
.contact-page {
    background-color: transparent;
}

.hover-lift:hover {
    transform: translateY(-8px);
    box-shadow: 0 15px 30px rgba(0,0,0,0.5);
    border-color: rgba(255, 255, 255, 0.3) !important;
}

.gap-6 {
    gap: 24px;
}

.social-btn:hover {
    transform: scale(1.1) translateY(-5px);
}



@keyframes float {
    0% { transform: translateY(0) rotate(0); }
    50% { transform: translateY(-30px) rotate(5deg); }
    100% { transform: translateY(0) rotate(0); }
}

.animate-float {
    animation: float 15s ease-in-out infinite;
}
</style>
