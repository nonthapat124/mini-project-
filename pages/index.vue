<script setup>
import { ref, onMounted, computed } from 'vue'

definePageMeta({
  layout: 'default'
})

const projects = ref([])
const { getOptimizedImage } = useImageHelper()

onMounted(async () => {
    try {
        const data = await $fetch('/api/projects')
        projects.value = data
    } catch (error) {
        console.error('Error fetching projects:', error)
    }
})

const heroImages = [
    'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=800&q=80', // Football
    'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=800&q=80', // Stadium
    'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=800&q=80', // Action
    'https://plus.unsplash.com/premium_photo-1684754402685-61dd83311059?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGZvb3RiYWxsfGVufDB8fDB8fHww' // Ball
]

const featuredProjects = computed(() => {
    // Return top 3 filtered by 'On Process' or 'Published', here we take all non-archived/draft or just all for now as user requested "items added"
    // Assuming 'เผยแพร่' is the status for published.
    return projects.value.filter(p => p.status === 'เผยแพร่').slice(0, 3) 
})
</script>

<template>
    <div class="landing-page">
        <!-- Hero Section -->
        <v-container class="fill-height h-screen d-flex align-center justify-center">
            <v-row align="center" justify="center">
                <v-col cols="12" md="6" class="text-center text-md-left">
                     <div class="d-inline-flex align-center px-4 py-2 mb-6 rounded-pill border-opacity-50 animate-fade-in-up" 
                        style="background: rgba(34, 197, 94, 0.15); border: 1px solid rgba(74, 222, 128, 0.5); box-shadow: 0 0 15px rgba(34, 197, 94, 0.3);">
                        <v-icon icon="mdi-code-tags" color="green-accent-2" size="small" class="mr-2"></v-icon>
                        <span class="text-white font-weight-bold tracking-wider text-uppercase text-body-2">Web Developer & Designer</span>
                    </div>
                    <h1 class="text-6xl md:text-8xl font-weight-bold mb-8 leading-tight animate-fade-in-up delay-100 text-shadow-sm text-white font-number">
                        สร้างสรรค์ประสบการณ์ <br />
                        <span class="text-gradient">ดิจิทัล</span> ที่เหนือกว่า
                    </h1>
                    <p class="text-grey-lighten-1 text-2xl mb-12 animate-fade-in-up delay-200" style="max-width: 600px">
                        ผมสร้างเว็บแอปพลิเคชันที่เข้าถึงง่าย สวยงาม และมีประสิทธิภาพ มาร่วมเปลี่ยนจินตนาการของคุณให้เป็นจริงกันเถอะ
                    </p>
                    <div class="d-flex gap-4 justify-center justify-md-start animate-fade-in-up delay-300">
                        <v-btn size="x-large" color="green-darken-1" class="text-capitalize rounded-lg px-10 font-weight-bold elevation-10 button-glow">
                            ดูผลงานของฉัน
                        </v-btn>
                        <v-btn size="x-large" variant="outlined" class="text-capitalize rounded-lg px-10 font-weight-bold border-opacity-50 hover-glow text-green-accent-2 border-green-accent-2">
                            ติดต่อฉัน
                        </v-btn>
                    </div>
                </v-col>
                <v-col cols="12" md="6" class="d-flex justify-center position-relative">
                     <div class="hero-image-wrapper animate-float delay-200">
                        <!-- Background Blob -->
                        <div class="blob-bg animate-pulse-slow"></div>
                        <div class="hero-image-container relative z-10 rounded-xl elevation-20 glass-card overflow-hidden border-green-500/30">
                            <v-carousel
                                cycle
                                height="500"
                                hide-delimiters
                                show-arrows="hover"
                                interval="4000"
                                class="rounded-xl"
                            >
                                <v-carousel-item
                                    v-for="(item, i) in heroImages"
                                    :key="i"
                                    :src="item"
                                    cover
                                    class="transform transition-transform duration-700"
                                >
                                    <template v-slot:placeholder>
                                        <div class="d-flex align-center justify-center fill-height bg-slate-900">
                                            <v-progress-circular indeterminate color="green-lighten-3"></v-progress-circular>
                                        </div>
                                    </template>
                                </v-carousel-item>
                            </v-carousel>
                            <!-- Image overlay gradient for better text contrast if needed, or just aesthetic -->
                            <div class="absolute inset-0 bg-gradient-to-t from-green-900/40 to-transparent pointer-events-none"></div>
                        </div>
                        <!-- Floating Elements -->
                        <div class="floating-badge badge-1 glass-card pa-4 animate-float delay-100">
                             <v-icon color="amber-400" size="40">mdi-trophy</v-icon>
                        </div>
                        <div class="floating-badge badge-2 glass-card pa-4 animate-float delay-500">
                             <v-icon color="green-400" size="40">mdi-soccer-field</v-icon>
                        </div>
                    </div>
                </v-col>
            </v-row>
        </v-container>

        <!-- Stats Section -->
        <v-container class="py-12 animate-fade-in-up delay-500">
            <v-row justify="center">
                <v-col cols="12" md="10">
                    <div class="glass-card pa-10 rounded-xl d-flex flex-wrap justify-space-around align-center border-t border-green-500/20">
                        <div class="text-center transform transition hover:scale-110">
                            <h3 class="text-4xl md:text-5xl font-weight-bold text-gradient mb-1">MVP</h3>
                            <p class="text-body-1 text-grey-lighten-2 font-weight-medium">Performance</p>
                        </div>
                         <div class="text-center transform transition hover:scale-110">
                            <h3 class="text-4xl md:text-5xl font-weight-bold text-gradient mb-1">10+</h3>
                            <p class="text-body-1 text-grey-lighten-2 font-weight-medium">Matches Won (Projects)</p>
                        </div>
                         <div class="text-center transform transition hover:scale-110">
                            <h3 class="text-4xl md:text-5xl font-weight-bold text-gradient mb-1">100%</h3>
                            <p class="text-body-1 text-grey-lighten-2 font-weight-medium">Goal Success</p>
                        </div>
                    </div>
                </v-col>
            </v-row>
        </v-container>

        <!-- Featured Projects Section -->
        <v-container class="py-24">
            <div class="mb-16 text-center md:text-left animate-fade-in-up">
                <div class="d-flex align-center justify-center justify-md-start mb-4">
                     <v-icon icon="mdi-star" color="amber-400" class="mr-2 animate-spin-slow"></v-icon>
                     <h2 class="text-4xl md:text-5xl font-weight-bold text-glow text-white font-number italic">HIGHLIGHTS</h2>
                </div>
                <div class="w-32 h-2 bg-gradient-to-r from-green-500 to-amber-500 rounded-full mx-auto mx-md-0"></div>
            </div>

            <v-row>

                <v-col v-for="(project, index) in featuredProjects" :key="project.id" cols="12" md="4" class="animate-fade-in-up" :style="`animation-delay: ${index * 150}ms`">
                    <v-hover v-slot="{ isHovering, props }">
                        <v-card
                            v-bind="props"
                            class="glass-card h-100 d-flex flex-column project-card cursor-pointer"
                            :elevation="isHovering ? 20 : 4"
                            color="transparent"
                            theme="dark"
                            :to="`/portfolio/${project.id}`"
                            style="border: 1px solid rgba(34, 197, 94, 0.3);"
                        >
                            <div class="overflow-hidden rounded-t-xl position-relative">
                                <v-img
                                    :src="getOptimizedImage(project.image) || `https://picsum.photos/500/300?random=${index+10}`"
                                    height="240"
                                    cover
                                    class="transition-transform duration-500 bg-grey-darken-4"
                                    :class="{'scale-110': isHovering}"
                                    error-src="https://picsum.photos/500/300?blur=5"
                                >
                                    <template v-slot:placeholder>
                                        <div class="d-flex align-center justify-center fill-height">
                                            <v-progress-circular indeterminate color="green-lighten-3"></v-progress-circular>
                                        </div>
                                    </template>
                                </v-img>
                                <!-- Player Card Stats Overlay -->
                                <div class="absolute bottom-0 left-0 w-full p-2 bg-gradient-to-t from-green-900/90 to-transparent d-flex justify-space-between align-end">
                                     <div class="text-xs font-weight-bold text-amber-400">FWD / DEV</div>
                                     <div class="text-h6 font-weight-black text-white italic font-number">{{ 90 + index }}</div>
                                </div>
                            </div>

                            <v-card-text class="flex-grow-1 pt-6 px-6">
                                <div class="d-flex justify-space-between align-center mb-3">
                                     <v-chip size="small" color="green" variant="tonal" class="font-weight-bold text-uppercase tracking-wider">{{ project.category }}</v-chip>
                                      <span class="text-caption text-grey">{{ useTimeAgo(project.created_at) }}</span>
                                </div>
                                <h3 class="text-2xl font-weight-bold mb-3 group-hover:text-amber-400 transition-colors text-white font-number">{{ project.title }}</h3>
                                <p class="text-grey-lighten-2 mb-4 leading-relaxed line-clamp-3">
                                    {{ project.description }}
                                </p>
                            </v-card-text>
                            
                             <v-card-actions class="px-6 pb-6">
                                <v-btn variant="text" color="green-accent-2" class="text-capitalize font-weight-bold text-lg" append-icon="mdi-arrow-right" :to="`/portfolio/${project.id}`">View Match Stats</v-btn>
                            </v-card-actions>
                        </v-card>
                    </v-hover>
                </v-col>
            </v-row>
            
             <div class="text-center mt-16 animate-fade-in-up delay-200">
                <v-btn to="/portfolio" variant="outlined" size="x-large" class="text-capitalize rounded-lg px-12 border-green-500 text-green-400 hover:bg-green-500/10">ดูผลงานทั้งหมด</v-btn>
            </div>
        </v-container>
        

    </div>
</template>

<style scoped>
/* Tailwind-like utilities */
.text-2xl { font-size: 1.5rem; line-height: 2rem; }
.text-4xl { font-size: 2.5rem; line-height: 1.2; }
.text-5xl { font-size: 3.5rem; line-height: 1.1; }
.text-6xl { font-size: 4.5rem; line-height: 1; }
.text-7xl { font-size: 5.5rem; line-height: 1; }
.text-8xl { font-size: 7rem; line-height: 1; }
.text-xl { font-size: 1.35rem; line-height: 1.8; }
.text-lg { font-size: 1.25rem; }
.leading-tight { line-height: 1.1; }
.leading-relaxed { line-height: 1.6; }
.gap-4 { gap: 1rem; }
.h-screen { min-height: 85vh; }
.w-32 { width: 8rem; }
.h-2 { height: 0.5rem; }
.rounded-full { border-radius: 9999px; }
.tracking-widest { letter-spacing: 0.1em; }

.landing-page {
    position: relative;
    z-index: 2;
}

.hero-image-wrapper {
    position: relative;
}

.blob-bg {
    position: absolute;
    top: -30px;
    right: -30px;
    width: 110%;
    height: 110%;
    background: radial-gradient(circle, rgba(34, 197, 94, 0.4) 0%, rgba(0,0,0,0) 70%);
    z-index: 0;
    border-radius: 50%;
}



.floating-badge {
    position: absolute;
    z-index: 20;
    border-radius: 12px;
}
.badge-1 { top: -20px; left: -20px; }
.badge-2 { bottom: -20px; right: -20px; }

.button-glow {
    box-shadow: 0 0 20px rgba(34, 197, 94, 0.5);
    transition: box-shadow 0.3s ease;
}
.button-glow:hover {
    box-shadow: 0 0 30px rgba(34, 197, 94, 0.8);
}

.hover-glow:hover {
    box-shadow: 0 0 15px rgba(255, 255, 255, 0.2);
}

.scale-110 { transform: scale(1.1); }
.transform { transform: var(--tw-transform); }

.hero-image-container {
    box-shadow: 0 0 50px -10px rgba(34, 197, 94, 0.4);
    transition: box-shadow 0.5s ease;
    border: 1px solid rgba(255, 255, 255, 0.1);
}

.hero-image-container:hover {
    box-shadow: 0 0 70px -10px rgba(34, 197, 94, 0.6);
    border-color: rgba(34, 197, 94, 0.3);
}
</style>
