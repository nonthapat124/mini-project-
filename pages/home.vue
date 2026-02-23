<script setup>
import { ref, onMounted, computed } from 'vue'
import { useDisplay } from 'vuetify'

definePageMeta({
  layout: 'default'
})

const { mobile } = useDisplay()
const projects = ref([])
const { getOptimizedImage } = useImageHelper()

// Mock Data for Football Clubs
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



const settings = ref({})

onMounted(async () => {
    try {
        const [projectsData, settingsData] = await Promise.all([
            $fetch('/api/projects'),
            $fetch('/api/settings').catch(() => null)
        ])
        projects.value = projectsData
        if (settingsData) {
            settings.value = settingsData
        }
    } catch (error) {
        console.error('Error fetching data:', error)
    }
})

const featuredProjects = computed(() => {
    // Return top 3 filtered by 'เผยแพร่' or similar status
    return projects.value.filter(p => p.status === 'เผยแพร่').slice(0, 3) 
})
</script>

<template>
    <div class="home-page overflow-x-hidden">

        <!-- Hero Section -->
        <section class="min-h-screen d-flex align-center justify-center position-relative py-16">
            <!-- Background Elements -->
            <div class="hero-bg-glow"></div>
            
            <v-container>
                <v-row align="center" justify="center">
                    <v-col cols="12" md="6" class="text-center text-md-left z-10">
                        <div class="d-inline-flex align-center px-4 py-2 mb-6 rounded-pill glass-border animate-fade-in-up">
                            <span class="relative flex h-3 w-3 mr-3">
                              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                              <span class="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                            </span>
                            <span class="text-grey-lighten-1 text-subtitle-2 font-weight-medium tracking-wide">Ready for Next Match</span>
                        </div>

                        <h1 class="text-6xl md:text-8xl lg:text-9xl font-weight-black mb-8 leading-tight animate-fade-in-up delay-100 text-white font-chakra">
                            {{ settings.hero_title || 'CRAFTING' }} <br/>
                            <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-500 text-glow">
                                {{ settings.hero_subtitle || 'DIGITAL MAGIC' }}
                            </span>
                        </h1>
                        
                        <p class="text-grey-lighten-1 text-h5 md:text-h4 font-weight-light mb-12 animate-fade-in-up delay-200" style="max-width: 700px; line-height: 1.6; white-space: pre-line;">
                            <template v-if="settings.bio && settings.bio !== 'Welcome to my portfolio.' && settings.bio !== 'Database connection failed. Please check .env'">
                                {{ settings.bio }}
                            </template>
                            <template v-else>
                                ยินดีต้อนรับสู่ <span class="text-white font-weight-bold">แฟ้มสะสมผลงาน (Portfolio)</span> ของผม แหล่งรวบรวมประสบการณ์ ทักษะ และโครงการต่างๆ ที่ได้สร้างสรรค์และเรียนรู้ตลอดระยะเวลาที่ผ่านมา
                            </template>
                        </p>

                        <div class="d-flex flex-wrap justify-center justify-md-start animate-fade-in-up delay-300">
                             <v-btn size="x-large" color="white" variant="flat" class="text-capitalize rounded-pill px-10 text-black font-weight-black elevation-12 hover-scale me-6 mb-4 mb-md-0 d-flex align-center" style="font-size: 1.15rem; letter-spacing: 0.5px;" to="/portfolio">
                                สถิติการแข่งขันทั้งหมด
                                <v-icon icon="mdi-soccer" end class="ml-3"></v-icon>
                            </v-btn>
                            <v-btn size="x-large" variant="outlined" class="text-capitalize rounded-pill px-10 font-weight-bold text-white hover-glow glass-btn d-flex align-center" style="border: 2px solid rgba(255,255,255,0.6) !important; background: rgba(0,0,0,0.6); font-size: 1.15rem; letter-spacing: 0.5px; backdrop-filter: blur(12px); text-shadow: 0 2px 4px rgba(0,0,0,0.8);" to="/about">
                                เกี่ยวกับนักเตะ (Profile)
                            </v-btn>
                        </div>

                        <!-- Stats -->
                        <div class="d-flex gap-8 mt-16 justify-center justify-md-start animate-fade-in-up delay-400">
                            <div>
                                <h4 class="text-4xl font-weight-bold text-white font-chakra">{{ settings.exp_years || '5' }}</h4>
                                <p class="text-grey text-caption text-uppercase tracking-wider">Seasons</p>
                            </div>
                            <v-divider vertical color="grey-darken-3" class="h-auto my-1"></v-divider>
                            <div>
                                <h4 class="text-4xl font-weight-bold text-white font-chakra">{{ settings.projects_count || '200+' }}</h4>
                                <p class="text-grey text-caption text-uppercase tracking-wider">Matches</p>
                            </div>
                            <v-divider vertical color="grey-darken-3" class="h-auto my-1"></v-divider>
                            <div>
                                <h4 class="text-4xl font-weight-bold text-white font-chakra">{{ settings.satisfaction_rate || '100%' }}</h4>
                                <p class="text-grey text-caption text-uppercase tracking-wider">Win Rate</p>
                            </div>
                        </div>
                    </v-col>

                    <v-col cols="12" md="6" class="d-none d-md-flex align-center justify-center position-relative h-100" style="max-height: 700px;">
                        <!-- Styled Frame Container -->
                        <div class="hero-image-container position-relative rounded-[2rem] p-3" style="height: 600px; width: 450px; background: rgba(15, 23, 42, 0.4); border: 1px solid rgba(56, 189, 248, 0.2); box-shadow: 0 0 40px rgba(56, 189, 248, 0.1), inset 0 0 20px rgba(0,0,0,0.5);">
                            <!-- Inner Container with Fade Mask -->
                            <div class="w-100 h-100 rounded-2xl overflow-hidden position-relative" style="mask-image: linear-gradient(to bottom, transparent, black 15%, black 85%, transparent); -webkit-mask-image: linear-gradient(to bottom, transparent, black 15%, black 85%, transparent);">
                                <div class="absolute inset-0 bg-gradient-to-tr from-sky-500/10 to-blue-500/10 z-0"></div>
                                
                                <!-- Scrolling Content Wrapper -->
                                <div class="vertical-marquee-wrapper h-100 w-100 position-relative z-10">
                                    <div class="vertical-marquee-content">
                                        <!-- Duplicate for seamless loop -->
                                        <div v-for="i in 2" :key="i" class="d-flex flex-column gap-6 pb-6 pt-4">
                                            <div v-for="(project, idx) in projects.slice(0, 5)" :key="`${i}-${idx}`" class="w-100 px-4">
                                                <v-img
                                                    :src="getOptimizedImage(project.image) || `https://picsum.photos/500/350?random=${idx}`"
                                                    class="rounded-xl shadow-lg border border-white/10 glass-card"
                                                    cover
                                                    height="350"
                                                    width="100%"
                                                ></v-img>
                                            </div>
                                             <!-- Fallback if no projects -->
                                            <div v-if="projects.length === 0" v-for="n in 3" :key="`fallback-${n}`" class="w-100 px-4">
                                                 <v-img
                                                    :src="`https://picsum.photos/500/350?random=${n + (i * 10)}`"
                                                    class="rounded-xl shadow-lg border border-white/10 glass-card"
                                                    cover
                                                    height="350"
                                                    width="100%"
                                                ></v-img>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Decorative Corners -->
                            <div class="absolute top-0 right-0 w-8 h-8 cursor-pointer rounded-tr-[2rem] border-t-2 border-r-2 border-blue-400 z-20"></div>
                            <div class="absolute bottom-0 left-0 w-8 h-8 cursor-pointer rounded-bl-[2rem] border-b-2 border-l-2 border-cyan-400 z-20"></div>
                            <div class="absolute top-0 left-0 w-8 h-8 cursor-pointer rounded-tl-[2rem] border-t-2 border-l-2 border-indigo-400 opacity-50 z-20"></div>
                            <div class="absolute bottom-0 right-0 w-8 h-8 cursor-pointer rounded-br-[2rem] border-b-2 border-r-2 border-blue-600 opacity-50 z-20"></div>
                        </div>
                    </v-col>
                </v-row>
            </v-container>
            
            <!-- Scroll Down Indicator -->
            <div class="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer opacity-70 hover:opacity-100">
                <v-icon icon="mdi-mouse" color="white" size="32"></v-icon>
            </div>
        </section>

        <!-- Infinite Skills Marquee as Football LED Board -->
        <section class="py-12 bg-slate-900/80 position-relative overflow-hidden border-y border-white/5">
            <!-- Stadium Atmosphere Overlay -->
            <div class="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-black/60 pointer-events-none"></div>
            
            <v-container fluid class="pa-0 d-flex justify-center position-relative z-10">
                 <!-- 3D Perspective Container -->
                 <div class="led-board-container transform perspective-1000 rotate-x-5">
                    <div class="led-board-bezel">
                        <div class="led-display">
                            <div class="led-grid-overlay"></div>
                            
                            <!-- Text/Info Marquee (Bottom Row) -->
                            <div class="marquee-wrapper overflow-hidden">
                                <div class="marquee-content d-flex gap-0">
                                    <!-- Duplicate content for seamless loop -->
                                    <div v-for="i in 2" :key="i" class="d-flex align-center">
                                        <div v-for="club in footballClubs" :key="club.name" class="led-ad-item d-flex align-center justify-center px-12 py-4" :style="`border-left: 4px solid ${club.color}`">
                                            <div class="mr-6 led-glow" style="width: 60px; height: 60px;">
                                                <v-img :src="club.image" width="100%" height="100%" contain></v-img>
                                            </div>
                                            <span class="text-h3 font-weight-black text-white font-chakra text-uppercase led-text" :style="`text-shadow: 0 0 10px ${club.color}`">{{ club.name }}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- Board Reflection/Shadow on Grass -->
                    <div class="led-reflection mx-auto w-95 h-4 bg-black/40 blur-xl rounded-[50%]"></div>
                 </div>
            </v-container>
        </section>

        <!-- Featured Projects -->
        <section class="py-24 position-relative">
            <v-container>
                <div class="d-flex flex-column flex-md-row justify-space-between align-md-end mb-16 px-4">
                    <div>
                        <div class="text-white font-weight-bold mb-2 tracking-widest text-uppercase">Best Matches</div>
                        <h2 class="text-4xl md:text-5xl font-weight-bold text-white font-chakra">Featured <span class="text-blue-400">Highlights</span></h2>
                    </div>
                    <v-btn variant="text" color="white" append-icon="mdi-arrow-right" class="mt-4 mt-md-0 text-capitalize text-h6" to="/portfolio">
                        ดูการแข่งขันทั้งหมด
                    </v-btn>
                </div>

                <v-row>
                    <v-col v-for="(project, index) in featuredProjects" :key="project.id" cols="12" md="4" class="mb-8">
                        <v-hover v-slot="{ isHovering, props }">
                            <v-card
                                v-bind="props"
                                class="glass-card-premium rounded-xl overflow-hidden h-100 d-flex flex-column"
                                elevation="0"
                                color="transparent"
                                :to="`/portfolio/${project.id}`"
                            >
                                <div class="position-relative overflow-hidden" style="padding-top: 65%;">
                                    <v-img
                                        :src="getOptimizedImage(project.image) || `https://picsum.photos/500/300?random=${index}`"
                                        absolute
                                        cover
                                        class="transition-transform duration-700 w-100 h-100 top-0 left-0"
                                        :class="{'scale-110': isHovering}"
                                    >
                                        <template v-slot:placeholder>
                                            <div class="d-flex align-center justify-center fill-height bg-grey-darken-4">
                                                <v-progress-circular indeterminate color="green"></v-progress-circular>
                                            </div>
                                        </template>
                                    </v-img>
                                    <div class="absolute inset-0 bg-black/40 transition-opacity duration-300" :class="{'opacity-0': isHovering, 'opacity-100': !isHovering}"></div>
                                    <div class="absolute top-4 right-4 animate-fade-in-up">
                                        <v-chip color="cyan" variant="flat" size="small" class="font-weight-bold text-uppercase tracking-wider glass-chip">
                                            {{ project.category }}
                                        </v-chip>
                                    </div>
                                </div>

                                <v-card-text class="pt-6 px-6 pb-6 flex-grow-1 d-flex flex-column">
                                    <h3 class="text-2xl font-weight-bold text-white mb-2 font-chakra transition-colors duration-300" :class="{'text-sky-400': isHovering}">
                                        {{ project.title }}
                                    </h3>
                                    <p class="text-grey-lighten-1 line-clamp-2 mb-4 text-body-1 font-weight-light">
                                        {{ project.description }}
                                    </p>
                                    <div class="mt-auto pt-4 border-t border-white/10 d-flex justify-space-between align-center">
                                        <span class="text-caption text-grey">View Case Study</span>
                                        <v-icon icon="mdi-arrow-top-right" size="small" :color="isHovering ? 'sky-400' : 'white'" class="transition-all"></v-icon>
                                    </div>
                                </v-card-text>
                            </v-card>
                        </v-hover>
                    </v-col>
                </v-row>
            </v-container>
        </section>



        <!-- CTA Section -->
        <section class="py-24 d-flex align-center justify-center position-relative">
             <div class="glass glass-cta rounded-3xl overflow-hidden mx-4 w-100 max-w-5xl position-relative">
                 <div class="absolute inset-0 bg-gradient-to-r from-blue-900/50 to-indigo-900/50 z-0 bg-image-opacity"></div>
                 <v-container class="position-relative z-10 py-16 text-center">
                    <h2 class="text-4xl md:text-6xl font-weight-bold text-white font-chakra mb-6">Ready for the Next Match?</h2>
                    <p class="text-h6 text-grey-lighten-2 font-weight-light mb-10 max-w-2xl mx-auto">
                        มาเป็นส่วนหนึ่งของทีมเรา หรือร่วมพูดคุยสถิติต่างๆ ด้านฟุตบอลกัน!
                    </p>
                    <v-btn size="x-large" color="blue" class="text-white font-weight-bold rounded-xl px-12 elevation-10 hover-scale">
                        ร่วมทีมกับเรา
                        <v-icon icon="mdi-whistle" end class="ml-2"></v-icon>
                    </v-btn>
                 </v-container>
             </div>
        </section>

    </div>
</template>

<style scoped>
/* Font Overrides */
.font-chakra {
    font-family: 'Chakra Petch', sans-serif !important;
}

/* Animations & Effects */
.hover-scale {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.hover-scale:hover {
    transform: translateY(-3px) scale(1.02);
    box-shadow: 0 10px 20px rgba(0,0,0,0.2) !important;
}

.text-gradient {
    background: linear-gradient(135deg, #ffffff 0%, #4ade80 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
}
.text-gradient-blue {
    background: linear-gradient(135deg, #ffffff 0%, #60a5fa 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
}

.glass-border {
    border: 1px solid rgba(255, 255, 255, 0.1);
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(10px);
}

.glass-btn {
    backdrop-filter: blur(8px);
    background: rgba(255,255,255,0.05) !important;
    border-color: rgba(255,255,255,0.2) !important;
}
.glass-btn:hover {
    background: rgba(255,255,255,0.1) !important;
    border-color: rgba(255,255,255,0.4) !important;
}

.hero-bg-glow {
    position: absolute;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, rgba(0,0,0,0) 70%);
    top: -10%;
    left: -10%;
    border-radius: 50%;
    z-index: 0;
    pointer-events: none;
}

/* LED Board Styling */
.led-board-container {
    width: 100%;
    max-width: 100%;
    padding: 0;
    margin: 0;
}

.led-board-bezel {
    background: #111;
    padding: 10px 0 15px 0; /* Remove horizontal padding on bezel too */
    border-radius: 0; /* No rounded corners on sides */
    box-shadow: 
        0 10px 30px rgba(0,0,0,0.8),
        inset 0 2px 5px rgba(255,255,255,0.2);
    border-top: 1px solid #333;
    border-bottom: 1px solid #333;
    border-left: none;
    border-right: none;
}

.led-display {
    background-color: #002244;
    position: relative;
    overflow: hidden;
    height: 120px;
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
    box-shadow: inset 0 0 50px rgba(0,0,0,0.9);
}

.led-ad-item {
    background-color: #002244;
    min-width: 400px;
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
    animation: marquee 20s linear infinite;
    white-space: nowrap;
}
@keyframes marquee {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
}

/* Featured Projects Cards */
.glass-card-premium {
    background: rgba(20, 20, 20, 0.6);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.08);
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.glass-card-premium:hover {
    transform: translateY(-10px);
    border-color: rgba(56, 189, 248, 0.5); /* Sky-400 */
    box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.5);
}

.glass-chip {
    backdrop-filter: blur(8px);
    background: rgba(15, 23, 42, 0.9) !important;
}

/* CTA Glass */
.glass-cta {
    background: rgba(15, 23, 42, 0.4);
    border: 1px solid rgba(56, 189, 248, 0.1);
    box-shadow: 0 0 50px rgba(56, 189, 248, 0.1);
}

.bg-image-opacity {
    background-image: url('https://images.unsplash.com/photo-1522778119026-d647f0565c6a?auto=format&fit=crop&w=1920&q=80');
    background-size: cover;
    background-position: center;
    opacity: 0.3;
}

/* Utilities */
.tracking-widest { letter-spacing: 0.15em; }
.leading-tight { line-height: 1.1; }

.h-80px {
    height: 80px;
}

/* Vertical Marquee Animation */
.vertical-marquee-wrapper {
    overflow: hidden;
}

.vertical-marquee-content {
    animation: vertical-marquee 30s linear infinite;
    display: flex;
    flex-direction: column;
}

@keyframes vertical-marquee {
    0% { transform: translateY(0); }
    100% { transform: translateY(-50%); }
}

/* Pause on Hover */
.hero-image-container:hover .vertical-marquee-content {
    animation-play-state: paused;
}
</style>