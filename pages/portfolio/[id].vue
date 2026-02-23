<template>
    <div class="portfolio-detail">
        <v-container class="py-16">
            <!-- Back Button -->
            <v-btn
                variant="text"
                color="grey-lighten-1"
                prepend-icon="mdi-arrow-left"
                to="/portfolio"
                class="mb-8"
            >
                กลับไปหน้าผลงาน
            </v-btn>

            <div v-if="loading" class="d-flex justify-center align-center py-16">
                <v-progress-circular indeterminate color="blue" size="64"></v-progress-circular>
            </div>

            <v-row v-else>
                <!-- Project Image/Gallery -->
                <v-col cols="12" md="7">
                     <v-card class="glass-card rounded-xl overflow-hidden mb-8" elevation="10">
                        <v-img
                            :src="project.image"
                            cover
                            height="500"
                            class="bg-grey-darken-4"
                        >
                            <template v-slot:placeholder>
                                <div class="d-flex align-center justify-center fill-height">
                                    <v-progress-circular indeterminate color="blue-lighten-3"></v-progress-circular>
                                </div>
                            </template>
                        </v-img>
                    </v-card>

                </v-col>

                <!-- Project Details -->
                <v-col cols="12" md="5">
                    <div class="pl-md-8 sticky-content">
                        <v-chip color="blue" variant="tonal" class="mb-4 font-weight-bold" size="large">{{ project.category }}</v-chip>
                        <h1 class="text-6xl font-weight-bold mb-8 text-white leading-tight text-glow">
                            {{ project.title }}
                        </h1>
                        
                        <v-card theme="dark" class="glass-card-premium pa-8 rounded-xl mb-10" elevation="10">
                             <h3 class="text-h5 font-weight-bold mb-6 text-blue-lighten-2 d-flex align-center">
                                 <v-icon icon="mdi-text-box-outline" class="mr-3" size="small"></v-icon>
                                 ภาพรวมโครงการ
                             </h3>
                             <p class="text-grey-lighten-1 leading-relaxed mb-8" style="font-size: 1.15rem !important;">
                                {{ project.description }}
                            </p>
                            
                            <v-divider class="mb-6 opacity-20"></v-divider>

                            <h3 class="text-h6 font-weight-bold mb-4 text-blue-lighten-2 d-flex align-center">
                                <v-icon icon="mdi-code-tags" class="mr-3" size="small"></v-icon>
                                เทคโนโลยีที่ใช้
                            </h3>
                             <div class="d-flex flex-wrap gap-3 mb-2">
                                <v-chip size="default" v-for="tech in project.technologies" :key="tech" color="blue-lighten-1" variant="tonal" class="font-weight-medium px-4">
                                    {{ tech }}
                                </v-chip>
                            </div>
                        </v-card>


                    </div>
                </v-col>
            </v-row>
        </v-container>
    </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { ref, onMounted } from 'vue'

definePageMeta({
  layout: 'default'
})

const route = useRoute()
const projectId = route.params.id
const loading = ref(true)
const project = ref({})

onMounted(async () => {
    try {
        const data = await $fetch(`/api/projects/${projectId}`)
        project.value = {
            ...data,
            // Mock technologies based on category for now as we don't have this column yet
            technologies: data.category === 'Web Design' ? ['Figma', 'UI/UX', 'CSS'] : ['Vue 3', 'Nuxt', 'Node.js', 'MySQL']
        }
    } catch (error) {
        console.error('Error fetching project details:', error)
    } finally {
        loading.value = false
    }
})
</script>

<style scoped>
.sticky-content {
    position: sticky;
    top: 100px;
}
.leading-tight { line-height: 1.2; }
.leading-relaxed { line-height: 1.75; }
.gap-2 { gap: 0.5rem; }
.gap-3 { gap: 0.75rem; }
.gap-4 { gap: 1rem; }

.glass-card-premium {
    background: rgba(15, 23, 42, 0.75);
    backdrop-filter: blur(16px);
    border: 1px solid rgba(56, 189, 248, 0.2);
    border-radius: 16px;
    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
}
</style>
