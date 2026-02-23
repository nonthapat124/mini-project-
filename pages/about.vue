<template>
    <div class="about-page">
        <v-container class="py-24">
            <!-- Hero Bio Section -->
            <v-row align="center" class="mb-24">
                <v-col cols="12" md="6" class="position-relative">
                    <div class="blob blob-about animate-pulse-slow"></div>
                    <!-- Image Wrapper with Glow and Hover Zoom -->
                    <div class="image-container rounded-xl overflow-hidden elevation-20 position-relative group">
                         <div class="overlay-gradient position-absolute w-100 h-100 z-10 opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
                        <v-img
                            :src="settings.about_image || 'https://picsum.photos/600/800?random=about'"
                            class="rounded-xl transition-transform duration-700 group-hover:scale-105"
                            cover
                            height="600"
                        ></v-img>
                    </div>

                     <div class="floating-card glass pa-5 rounded-xl position-absolute bottom-10 right-10 animate-float delay-500 border-white-10">
                        <div class="d-flex align-center gap-4">
                            <div class="icon-box bg-blue-500 rounded-lg pa-3 elevation-5">
                                <v-icon icon="mdi-trophy-variant" color="white" size="24"></v-icon>
                            </div>
                            <div>
                                <div class="text-caption text-grey-lighten-2 font-weight-bold text-uppercase tracking-wider">ประสบการณ์</div>
                                <div class="text-h6 font-weight-bold text-white leading-none mt-1">5+ ปี</div>
                            </div>
                        </div>
                    </div>
                </v-col>
                <v-col cols="12" md="6">
                    <div class="pl-md-12">
                         <div class="d-inline-flex align-center justify-center mb-6 glass rounded-pill px-4 py-2 animate-fade-in-up border-white-10">
                            <v-icon icon="mdi-account-details" color="blue-400" size="18" class="mr-2"></v-icon>
                            <span class="text-white font-weight-bold tracking-widest text-uppercase text-caption">ข้อมูลนักเตะ</span>
                        </div>
                        <h1 class="text-5xl md:text-7xl font-weight-black mb-6 text-white leading-tight animate-fade-in-up delay-100 font-chakra text-shadow-xl" style="text-shadow: 2px 4px 10px rgba(0,0,0,0.8);">
                            ประวัติส่วนตัว
                        </h1>
                        <p class="text-white text-2xl font-weight-medium mb-6 leading-relaxed animate-fade-in-up delay-200" style="max-width: 90%; text-shadow: 1px 2px 4px rgba(0,0,0,0.9);">
                            <template v-if="settings.bio && settings.bio !== 'Welcome to my portfolio.' && settings.bio !== 'Database connection failed. Please check .env'">
                                {{ settings.bio }}
                            </template>
                            <template v-else>
                                ผมเป็นผู้เล่นที่เต็มเปี่ยมไปด้วยวิสัยทัศน์ ทั้งในการรุกและรับ ผสมผสานทักษะอันยอดเยี่ยมเพื่อสร้างผลงานชิ้นเอกในสนาม ไม่เพียงแค่เพื่อชัยชนะ แต่เพื่อให้แฟนๆ ประทับใจ ตั้งแต่การวางแผนแท็คติกไปจนถึงการยิงประตูในวินาทีสุดท้าย ผมมีส่วนร่วมในทุกขั้นตอนเพื่อให้แน่ใจว่าทีมจะคว้าชัยชนะ
                            </template>
                        </p>
                        
                        <div v-if="settings.about_details" class="text-white font-weight-regular text-xl mb-12 leading-relaxed animate-fade-in-up delay-300" style="max-width: 85%; border-left: 5px solid #38bdf8; padding: 15px 25px; background: rgba(0,0,0,0.4); border-radius: 0 12px 12px 0; backdrop-filter: blur(8px); box-shadow: 0 4px 6px rgba(0,0,0,0.3); white-space: pre-line;">
                            {{ settings.about_details }}
                        </div>

                    </div>
                </v-col>
            </v-row>

            <!-- Skills Section -->
            <div class="mb-24">
                <div class="text-center mb-16 animate-fade-in-up">
                    <h2 class="text-4xl md:text-5xl font-weight-bold mb-4 text-white text-glow">ความเชี่ยวชาญด้านเทคนิค</h2>
                    <div class="w-24 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto"></div>
                </div>
                
                <v-row>
                    <v-col cols="12" md="4" v-for="(category, index) in skillCategories" :key="index" class="animate-fade-in-up" :style="`animation-delay: ${index * 100}ms`">
                        <div class="glass-card pa-8 rounded-xl h-100 hover-lift transition-all duration-300 border-white-10 position-relative overflow-hidden group">
                            <div class="bg-gradient-to-br from-blue-500/10 to-purple-500/10 position-absolute w-100 h-100 top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            
                            <div class="position-relative z-10">
                                <div class="icon-wrapper mb-6 d-inline-block pa-4 rounded-circle glass bg-white/5">
                                    <v-icon :icon="category.icon" color="blue-lighten-1" size="40"></v-icon>
                                </div>
                                <h3 class="text-2xl font-weight-bold text-white mb-6">{{ category.title }}</h3>
                                <div class="d-flex flex-wrap gap-2">
                                    <v-chip 
                                        v-for="skill in category.skills" 
                                        :key="skill" 
                                        color="white" 
                                        variant="outlined" 
                                        class="font-weight-bold border-opacity-50"
                                    >
                                        {{ skill }}
                                    </v-chip>
                                </div>
                            </div>
                        </div>
                    </v-col>
                </v-row>
            </div>

            <!-- Experience Timeline -->
            <div class="animate-fade-in-up delay-200">
                 <div class="text-center mb-16">
                    <h2 class="text-4xl md:text-5xl font-weight-bold mb-4 text-white" style="text-shadow: 0 4px 15px rgba(0,0,0,0.9);">เส้นทาง<span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300 font-weight-black" style="filter: drop-shadow(0 0 12px rgba(103,232,249,0.7));">นักเตะ</span></h2>
                    <div class="w-24 h-2 bg-gradient-to-r from-blue-400 to-cyan-300 rounded-full mx-auto shadow-blue-500/50" style="box-shadow: 0 0 15px rgba(56, 189, 248, 0.8);"></div>
                </div>

                <div class="timeline position-relative mx-auto pt-10 pb-0" style="max-width: 1000px;">
                    <!-- Animated Line -->
                    <div class="timeline-line bg-white position-absolute rounded-full" style="left: 50%; width: 4px; height: calc(100% - 64px); top: 40px; transform: translateX(-50%); box-shadow: 0 0 12px rgba(255, 255, 255, 0.6);"></div>
                    
                    <div v-for="(item, i) in experience" :key="i" class="timeline-item d-flex justify-space-between align-center mb-16 position-relative group">
                        <!-- Custom animated dot -->
                        <div class="timeline-dot position-absolute d-flex justify-center align-center" 
                             style="left: 50%; width: 40px; height: 40px; top: 50%; transform: translate(-50%, -50%); z-index: 2;">
                             <div class="w-5 h-5 rounded-circle bg-white elevation-10 ring-4 ring-white/40 group-hover:scale-150 transition-transform duration-300" style="box-shadow: 0 0 15px rgba(255, 255, 255, 0.8);"></div>
                        </div>
                        
                        <!-- Content -->
                        <div :class="['w-50 px-10', i % 2 === 0 ? 'text-right pr-16' : 'order-2 pl-16']">
                             <div class="glass-card pa-8 rounded-xl hover-glow hover-lift transition-all duration-300 border-white-10 position-relative text-left">
                                <!-- Connector Line -->
                                 <div class="connector position-absolute bg-white" 
                                     :style="i % 2 === 0 ? 'top: 50%; right: -64px; width: 64px; height: 2px; transform: translateY(-50%); box-shadow: 0 0 10px rgba(255, 255, 255, 0.6);' : 'top: 50%; left: -64px; width: 64px; height: 2px; transform: translateY(-50%); box-shadow: 0 0 10px rgba(255, 255, 255, 0.6);'"></div>

                                <div class="d-flex align-center gap-3 mb-3" :class="i % 2 === 0 ? 'flex-row-reverse' : ''">
                                    <v-chip size="small" color="blue" variant="flat" class="font-weight-bold text-white">{{ item.period }}</v-chip>
                                    <div class="h-px bg-white/20 flex-grow-1"></div>
                                </div>
                                
                                <h3 class="text-2xl font-weight-bold text-white mb-2" :class="i % 2 === 0 ? 'text-right' : ''">{{ item.role }}</h3>
                                
                                <div class="d-flex align-center gap-2 mb-4" :class="i % 2 === 0 ? 'justify-end' : ''">
                                    <v-icon icon="mdi-domain" size="18" color="blue-300"></v-icon>
                                    <p class="text-blue-200 font-weight-medium mb-0">{{ item.company }}</p>
                                </div>
                                
                                <p class="text-grey-lighten-2 text-body-1 leading-relaxed" :class="i % 2 === 0 ? 'text-right' : ''">{{ item.description }}</p>
                            </div>
                        </div>
                         <!-- Empty spacer for the other side -->
                        <div :class="['w-50', i % 2 === 0 ? 'order-2' : '']"></div>
                    </div>
                </div>
            </div>

        </v-container>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const settings = ref({})

onMounted(async () => {
    try {
        const data = await $fetch('/api/settings')
        if (data) {
            settings.value = data
        }
    } catch (error) {
        console.error('Error fetching settings:', error)
    }
})

const skillCategories = ref([
    {
        title: 'ทักษะเกมรุก (Attacking Skills)',
        icon: 'mdi-shoe-cleat',
        skills: ['การยิงประตู (Finishing)', 'การเลี้ยงบอล (Dribbling)', 'การจ่ายบอลทะลุช่อง (Through Balls)', 'การโหม่งทำประตู (Heading)', 'การยิงไกล (Long Shots)']
    },
    {
        title: 'ทักษะเกมรับ (Defending Skills)',
        icon: 'mdi-shield-half-full',
        skills: ['การสกัดบอล (Tackling)', 'การอ่านเกม (Interceptions)', 'การประกบตัว (Marking)', 'การยืนตำแหน่ง (Positioning)', 'ความแข็งแกร่ง (Strength)']
    },
    {
        title: 'ทักษะการสร้างสรรค์เกม (Playmaking & Teamwork)',
        icon: 'mdi-strategy',
        skills: ['วิสัยทัศน์ (Vision)', 'การผ่านบอลสั้น (Short Passing)', 'การครอสบอล (Crossing)', 'การเคลื่อนที่หาช่อง (Off the ball)', 'ความเป็นผู้นำ (Leadership)']
    }
])

const experience = ref([
    {
        period: '2022 - ปัจจุบัน',
        role: 'ผู้เล่นแกนหลัก (Key Player)',
        company: 'ทีมระดับจังหวัด / ระดับประเทศ',
        description: 'เป็นกำลังสำคัญของทีมในการคว้าแชมป์ระดับภูมิภาค มีส่วนร่วมทั้งในการทำประตูและการแอสซิสต์ ช่วยยกระดับฟอร์มการเล่นของทีมให้คงเส้นคงวา'
    },
    {
        period: '2020 - 2022',
        role: 'กัปตันทีมเยาวชน',
        company: 'สโมสรฟุตบอลโรงเรียน',
        description: 'นำทีมเยาวชนคว้าแชมป์ระดับเขต รับหน้าที่เป็นศูนย์กลางของทีมในการบัญชาเกมและกระตุ้นเพื่อนร่วมทีมให้มีฮึดสู้'
    },
    {
        period: '2018 - 2020',
        role: 'นักเตะดาวรุ่ง (Rising Star)',
        company: 'อะคาเดมีฝึกซ้อมท้องถิ่น',
        description: 'เริ่มต้นเส้นทางฟุตบอลด้วยการพัฒนาทักษะพื้นฐานและการทำความเข้าใจระบบแท็คติก จนคว้ารางวัลนักเตะยอดเยี่ยมประจำปี'
    }
])
</script>

<style scoped>
.about-page {
    overflow-x: hidden;
}

.blob-about {
    position: absolute;
    top: -20%;
    left: -20%;
    width: 140%;
    height: 140%;
    background: radial-gradient(circle, rgba(59,130,246,0.3) 0%, rgba(0,0,0,0) 70%);
    z-index: -1;
    border-radius: 50%;
}

.hover-lift:hover {
    transform: translateY(-10px);
}

.overlay-gradient {
    background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
}

.border-white-10 {
    border: 1px solid rgba(255, 255, 255, 0.1);
}

@media (max-width: 960px) {
    .timeline-line { left: 20px !important; }
    .timeline-dot { left: 20px !important; }
    .timeline-item { flex-direction: column; align-items: flex-start; }
    .w-50 { width: 100% !important; padding-left: 60px !important; padding-right: 0 !important; }
    .text-right { text-align: left !important; }
    .order-2 { order: 1 !important; }
    .justify-end { justify-content: flex-start !important; }
    .connector { display: none; }
}
</style>
