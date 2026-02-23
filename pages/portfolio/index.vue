<template>
    <div class="portfolio-page overflow-x-hidden min-h-screen" style="padding-top: 90px; padding-bottom: 90px; background-color: transparent;">
        <!-- Top Marquee (Fixed) -->
        <div class="position-fixed top-0 left-0 w-100 z-50" style="background: #002244;">
            <div class="led-board-bezel border-t-0">
                <div class="led-display h-80px">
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

    <v-container class="py-24">
        <div class="text-center mb-16 animate-fade-in-up">
            <h1 class="text-6xl md:text-8xl font-weight-bold mb-6 text-glow text-white">ผลงานของฉัน</h1>
            <p class="text-grey-lighten-1 text-2xl" style="max-width: 800px; margin: 0 auto;">
                รวบรวมสถิติการแข่งขัน ไฮไลต์ฟอร์มการเล่น และผลงานที่โดดเด่นในสนาม ตั้งแต่แมตช์กระชับมิตรไปจนถึงทัวร์นาเมนต์สำคัญ
            </p>
        </div>

        <!-- Filter Buttons -->
        <div class="d-flex justify-center flex-wrap gap-4 mb-16 animate-fade-in-up delay-100">
            <v-chip
                v-for="(category, index) in categories"
                :key="category"
                :color="selectedCategory === category ? 'blue' : 'grey-darken-3'"
                :variant="selectedCategory === category ? 'flat' : 'outlined'"
                class="px-8 py-3 text-body-1 font-weight-bold cursor-pointer transition-all hover:scale-105"
                size="large"
                @click="selectedCategory = category"
                :class="{'button-glow': selectedCategory === category}"
            >
                {{ category }}
            </v-chip>
        </div>

        <!-- Projects Grid -->
        <v-row>
            <transition-group name="fade" mode="out-in">
                <v-col
                    v-for="(project, index) in filteredProjects"
                    :key="project.id"
                    cols="12"
                    sm="6"
                    md="4"
                    class="animate-fade-in-up"
                    :style="`animation-delay: ${(index % 3) * 150}ms`"
                >
                     <v-hover v-slot="{ isHovering, props }">
                        <v-card
                            v-bind="props"
                            class="glass-card-premium h-100 d-flex flex-column group"
                            :elevation="isHovering ? 20 : 4"
                            :to="`/portfolio/${project.id}`"
                            color="transparent"
                            theme="dark"
                        >
                            <div class="position-relative overflow-hidden rounded-t-xl">
                                <v-img
                                    :src="getOptimizedImage(project.image) || `https://picsum.photos/500/300?random=${index}`"
                                    height="260"
                                    cover
                                    class="transition-transform duration-700 bg-grey-darken-4"
                                    :class="{'scale-110': isHovering}"
                                    error-src="https://picsum.photos/500/300?blur=5"
                                >
                                     <template v-slot:placeholder>
                                        <div class="d-flex align-center justify-center fill-height">
                                            <v-progress-circular indeterminate color="blue-lighten-3"></v-progress-circular>
                                        </div>
                                    </template>
                                </v-img>
                                <div class="overlay d-flex align-center justify-center transition-opacity duration-300" :class="{'opacity-100': isHovering, 'opacity-0': !isHovering}">
                                    <v-btn icon="mdi-magnify" color="white" variant="flat" size="large" class="transform" :class="{'scale-100': isHovering, 'scale-0': !isHovering}"></v-btn>
                                </div>
                            </div>

                            <v-card-text class="flex-grow-1 pt-6 px-6">
                                <div class="d-flex justify-space-between align-center mb-3">
                                     <span class="text-white text-caption font-weight-bold text-uppercase tracking-widest">{{ project.category }}</span>
                                     <span class="text-caption text-white">{{ useTimeAgo(project.created_at) }}</span>
                                </div>
                                <h3 class="text-2xl text-white font-weight-bold mb-3 group-hover:text-blue-400 transition-colors">{{ project.title }}</h3>
                                    <p class="text-white text-body-1 line-clamp-3 leading-relaxed mb-4">
                                        {{ project.description }}
                                    </p>
                                    
                                    <div class="mt-auto pt-4 border-t border-white/10 d-flex justify-space-between align-center">
                                        <span class="text-caption text-white">View Case Study</span>
                                        <v-icon icon="mdi-arrow-top-right" size="small" :color="isHovering ? 'sky-400' : 'white'" class="transition-all"></v-icon>
                                    </div>
                                </v-card-text>
                            </v-card>
                     </v-hover>
                </v-col>
            </transition-group>
        </v-row>
    </v-container>

        <!-- Bottom Marquee (Fixed) -->
        <div class="position-fixed bottom-0 left-0 w-100 z-50" style="background: #002244;">
            <div class="led-board-bezel border-b-0">
                <div class="led-display h-80px">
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

    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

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

const selectedCategory = ref('ทั้งหมด')
const projects = ref([])
const { getOptimizedImage } = useImageHelper()

onMounted(async () => {
    try {
        const data = await $fetch('/api/projects')
        // Filter out drafts for public view
        projects.value = data.filter(p => p.status === 'เผยแพร่')
    } catch (error) {
        console.error('Error fetching projects:', error)
    }
})

const categories = computed(() => {
    const cats = new Set(projects.value.map(p => p.category))
    return ['ทั้งหมด', ...Array.from(cats)]
})

const filteredProjects = computed(() => {
    if (selectedCategory.value === 'ทั้งหมด') {
        return projects.value
    }
    return projects.value.filter(project => project.category === selectedCategory.value)
})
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

.h-80px {
    height: 80px;
}

.gap-4 { gap: 1rem; }
.cursor-pointer { cursor: pointer; }
.tracking-widest { letter-spacing: 0.1em; }
.opacity-100 { opacity: 1 !important; }
.opacity-0 { opacity: 0; }
.scale-100 { transform: scale(1); }
.scale-0 { transform: scale(0); }
.text-2xl { font-size: 1.5rem; line-height: 2rem; }
.leading-relaxed { line-height: 1.6; }

.overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(15, 23, 42, 0.6);
    backdrop-filter: blur(2px);
    transition: all 0.3s ease;
}

.button-glow {
    box-shadow: 0 0 15px rgba(59, 130, 246, 0.4);
}

.line-clamp-3 {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.glass-card-premium {
    background: rgba(2, 6, 23, 0.85); /* Matches layout */
    backdrop-filter: blur(16px);
    border: 1px solid rgba(56, 189, 248, 0.2);
    border-radius: 16px;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.glass-card-premium:hover {
    transform: translateY(-5px) scale(1.01);
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2);
    border-color: rgba(56, 189, 248, 0.6);
}

/* Fade transition for grid items */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
</style>
