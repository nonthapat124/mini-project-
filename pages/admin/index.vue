<template>
    <div class="admin-dashboard overflow-x-hidden min-h-screen" style="padding-top: 90px; padding-bottom: 90px; background-color: #0f172a;">
        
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

        <v-container fluid>
            <!-- Header -->
            <div class="d-flex align-center justify-space-between mb-10 animate-fade-in-up">
                <div>
                    <h1 class="text-5xl font-weight-bold text-white mb-2 text-shadow-sm">แดชบอร์ดผู้จัดการทีม</h1>
                    <p class="text-h6 text-grey-lighten-1 font-weight-medium">จัดการข้อมูลสถิติและไฮไลต์แมตช์ฟุตบอล</p>
                </div>
                <v-btn color="red-accent-2" variant="tonal" prepend-icon="mdi-logout" @click="handleLogout">
                    ออกจากระบบ
                </v-btn>
            </div>

            <!-- Stats Cards -->
            <v-row class="mb-10 animate-fade-in-up delay-100">
                <v-col cols="12" md="4">
                    <v-card class="stat-card pa-6 position-relative overflow-hidden group" color="transparent" theme="dark" style="border-radius: 20px;">
                        <div class="stat-border" style="background: conic-gradient(from 0deg, transparent 60%, rgba(59, 130, 246, 0.1) 80%, #3b82f6 100%); filter: drop-shadow(0 0 10px #3b82f6);"></div>
                        <div class="stat-inner" style="background: linear-gradient(135deg, rgba(15,23,42,0.95), rgba(30,58,138,0.2));"></div>
                        <div class="stat-content d-flex align-start justify-space-between">
                            <div>
                                <p class="text-h6 text-uppercase text-grey-lighten-1 font-weight-bold mb-2 group-hover:text-blue-300 transition-colors">แมตช์ทั้งหมด</p>
                                <h3 class="text-6xl font-weight-bold text-white font-number drop-shadow-lg text-shadow-sm">{{ projects.length }}</h3>
                            </div>
                            <div class="icon-wrapper pa-3 rounded-circle transition-all duration-300" style="background: rgba(59, 130, 246, 0.1); border: 1px solid rgba(59, 130, 246, 0.2);">
                                <v-icon icon="mdi-soccer" color="blue" size="40" class="group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300"></v-icon>
                            </div>
                        </div>
                    </v-card>
                </v-col>
                <v-col cols="12" md="4">
                    <v-card class="stat-card pa-6 position-relative overflow-hidden group" color="transparent" theme="dark" style="border-radius: 20px;">
                        <div class="stat-border" style="background: conic-gradient(from 0deg, transparent 60%, rgba(34, 197, 94, 0.1) 80%, #22c55e 100%); filter: drop-shadow(0 0 10px #22c55e);"></div>
                        <div class="stat-inner" style="background: linear-gradient(135deg, rgba(15,23,42,0.95), rgba(20,83,45,0.2));"></div>
                        <div class="stat-content d-flex align-start justify-space-between">
                             <div>
                                <p class="text-h6 text-uppercase text-grey-lighten-1 font-weight-bold mb-2 group-hover:text-green-400 transition-colors">ยอดเข้าชม (30 วัน)</p>
                                <h3 class="text-6xl font-weight-bold text-white font-number drop-shadow-lg text-shadow-sm">1,240</h3>
                            </div>
                            <div class="icon-wrapper pa-3 rounded-circle transition-all duration-300" style="background: rgba(34, 197, 94, 0.1); border: 1px solid rgba(34, 197, 94, 0.2);">
                                <v-icon icon="mdi-eye-outline" color="green" size="40" class="group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-300"></v-icon>
                            </div>
                        </div>
                    </v-card>
                </v-col>
                 <v-col cols="12" md="4">
                    <v-card class="stat-card pa-6 position-relative overflow-hidden group" color="transparent" theme="dark" style="border-radius: 20px;">
                        <div class="stat-border" style="background: conic-gradient(from 0deg, transparent 60%, rgba(249, 115, 22, 0.1) 80%, #f97316 100%); filter: drop-shadow(0 0 10px #f97316);"></div>
                        <div class="stat-inner" style="background: linear-gradient(135deg, rgba(15,23,42,0.95), rgba(124,45,18,0.2));"></div>
                        <div class="stat-content d-flex align-start justify-space-between">
                             <div>
                                <p class="text-h6 text-uppercase text-grey-lighten-1 font-weight-bold mb-2 group-hover:text-orange-400 transition-colors">แมตช์เตรียมแข่ง</p>
                                <h3 class="text-6xl font-weight-bold text-white font-number drop-shadow-lg text-shadow-sm">{{ draftProjectsCount }}</h3>
                            </div>
                            <div class="icon-wrapper pa-3 rounded-circle transition-all duration-300" style="background: rgba(249, 115, 22, 0.1); border: 1px solid rgba(249, 115, 22, 0.2);">
                                <v-icon icon="mdi-whistle" color="orange" size="40" class="group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300"></v-icon>
                            </div>
                        </div>
                    </v-card>
                </v-col>
            </v-row>

            <!-- About Me Section -->
            <v-card class="glass-card rounded-xl pa-6 mb-10 animate-fade-in-up delay-150" color="transparent" theme="dark">
                <div class="d-flex align-center justify-space-between mb-6 border-b border-white/10 pb-4">
                    <h2 class="text-h4 font-weight-bold text-white">ข้อมูลเกี่ยวกับฉัน (About Me)</h2>
                    <v-btn color="blue" variant="elevated" @click="handleSaveSettings" :loading="savingSettings" class="px-6 rounded-pill text-capitalize font-weight-bold button-glow">
                        บันทึกข้อมูล
                    </v-btn>
                </div>

                <v-text-field
                    v-model="settingsForm.about_image"
                    label="ลิงก์รูปภาพ (About Me Image)"
                    variant="outlined"
                    color="blue"
                    class="mb-4 bg-white-5 rounded-lg text-white"
                    hide-details
                ></v-text-field>
                <v-textarea
                    v-model="settingsForm.bio"
                    label="รายละเอียดเกี่ยวกับตัวคุณ"
                    variant="outlined"
                    color="blue"
                    rows="4"
                    class="bg-white-5 rounded-lg text-white mb-4"
                    hide-details
                ></v-textarea>
                <v-textarea
                    v-model="settingsForm.about_details"
                    label="ข้อมูลเพิ่มเติม (ด้านหลังประวัติส่วนตัว)"
                    variant="outlined"
                    color="blue"
                    rows="4"
                    class="bg-white-5 rounded-lg text-white"
                    hide-details
                ></v-textarea>
            </v-card>

            <!-- Projects Section -->
            <v-card class="glass-card rounded-xl overflow-hidden animate-fade-in-up delay-200" color="transparent" theme="dark">
                <v-toolbar color="transparent" class="px-4 border-b border-white/10" height="auto">
                    <div class="d-flex flex-column w-100 py-4">
                        <div class="d-flex align-center justify-space-between mb-6">
                            <h2 class="text-h4 font-weight-bold text-white">ไฮไลต์การแข่งขัน</h2>
                            <v-btn 
                                size="large" 
                                variant="elevated" 
                                prepend-icon="mdi-plus" 
                                class="text-capitalize font-weight-bold button-glow px-8 rounded-pill" 
                                elevation="5"
                                style="background: linear-gradient(135deg, #2196F3 0%, #21CBF3 100%); color: white;"
                                @click="handleAddProject"
                            >
                                เพิ่มแมตช์ใหม่
                            </v-btn>
                        </div>
                        
                        <!-- Tabs -->
                        <div class="d-flex justify-center w-100 mb-6">
                            <div class="d-inline-flex align-center rounded-pill pa-2 mx-auto" style="background: rgba(0, 0, 0, 0.4); border: 1px solid rgba(255, 255, 255, 0.1); backdrop-filter: blur(10px); box-shadow: inset 0 2px 4px rgba(0,0,0,0.5);">
                                <v-btn
                                    variant="flat"
                                    :color="activeTab === 'all' ? 'blue' : 'transparent'"
                                    class="text-capitalize rounded-pill font-weight-bold px-8 mx-1 transition-all"
                                    :class="activeTab === 'all' ? 'text-white elevation-8 button-glow' : 'text-grey-lighten-1 hover-bg-white-5'"
                                    @click="activeTab = 'all'"
                                    height="44"
                                >
                                    ทั้งหมด
                                </v-btn>
                                
                                <v-btn
                                    variant="flat"
                                    :color="activeTab === 'เผยแพร่' ? 'green' : 'transparent'"
                                    class="text-capitalize rounded-pill font-weight-bold px-8 mx-1 transition-all"
                                    :class="activeTab === 'เผยแพร่' ? 'text-white elevation-8 shimmer' : 'text-grey-lighten-1 hover-bg-white-5'"
                                    @click="activeTab = 'เผยแพร่'"
                                    height="44"
                                >
                                    เผยแพร่
                                </v-btn>
                                
                                <v-btn
                                    variant="flat"
                                    :color="activeTab === 'ร่าง' ? 'orange' : 'transparent'"
                                    class="text-capitalize rounded-pill font-weight-bold px-8 mx-1 transition-all"
                                    :class="activeTab === 'ร่าง' ? 'text-white elevation-8 shimmer' : 'text-grey-lighten-1 hover-bg-white-5'"
                                    @click="activeTab = 'ร่าง'"
                                    height="44"
                                >
                                    ร่าง
                                </v-btn>
                                
                                <v-btn
                                    variant="flat"
                                    :color="activeTab === 'เก็บถาวร' ? 'grey-darken-2' : 'transparent'"
                                    class="text-capitalize rounded-pill font-weight-bold px-8 mx-1 transition-all"
                                    :class="activeTab === 'เก็บถาวร' ? 'text-white elevation-8 shimmer' : 'text-grey-lighten-1 hover-bg-white-5'"
                                    @click="activeTab = 'เก็บถาวร'"
                                    height="44"
                                >
                                    เก็บถาวร
                                </v-btn>
                            </div>
                        </div>
                    </div>

                    <v-dialog v-model="dialog" max-width="600px">
                        <v-card class="glass-card" theme="dark" color="transparent">
                            <v-card-title class="text-h5 font-weight-bold text-white pa-4">
                                {{ form.id ? 'แก้ไขข้อมูลแมตช์' : 'เพิ่มไฮไลต์แมตช์ใหม่' }}
                            </v-card-title>
                            <v-card-text>
                                <v-container>
                                    <v-row>
                                        <v-col cols="12">
                                            <v-text-field v-model="form.title" label="ชื่อแมตช์/รายการ*" required variant="outlined" color="blue"></v-text-field>
                                        </v-col>
                                        <v-col cols="12" sm="6">
                                            <v-text-field v-model="form.category" label="หมวดหมู่*" required variant="outlined" color="blue"></v-text-field>
                                        </v-col>
                                        <v-col cols="12" sm="6">
                                            <v-select v-model="form.status" :items="statusOptions" label="สถานะ" variant="outlined" color="blue"></v-select>
                                        </v-col>
                                        <v-col cols="12">
                                            <v-text-field v-model="form.image" label="ลิงก์รูปภาพ" variant="outlined" color="blue"></v-text-field>
                                        </v-col>
                                        <v-col cols="12">
                                            <v-textarea v-model="form.description" label="รายละเอียด" variant="outlined" color="blue" rows="3"></v-textarea>
                                        </v-col>
                                    </v-row>
                                </v-container>
                                <small class="text-grey-lighten-1">*ระบุว่าจำเป็นต้องกรอก</small>
                            </v-card-text>
                            <v-card-actions class="pa-4">
                                <v-spacer></v-spacer>
                                <v-btn color="blue-grey-lighten-1" variant="text" @click="dialog = false">
                                    ยกเลิก
                                </v-btn>
                                <v-btn color="blue" variant="elevated" @click="handleSaveProject" :loading="saving">
                                    {{ form.id ? 'บันทึกการแก้ไข' : 'บันทึกข้อมูลแมตช์' }}
                                </v-btn>
                            </v-card-actions>
                        </v-card>
                    </v-dialog>
                </v-toolbar>
                
                <v-table theme="dark" class="bg-transparent">
                    <thead>
                        <tr>
                            <th class="text-left text-white text-h6">รูปภาพ</th>
                            <th class="text-left text-white text-h6">ชื่อแมตช์</th>
                            <th class="text-left text-white text-h6">หมวดหมู่</th>
                            <th class="text-left text-white text-h6">สถานะ</th>
                            <th class="text-right text-white text-h6">จัดการ</th>
                        </tr>
                    </thead>
                    <TransitionGroup name="list" tag="tbody">
                        <tr v-if="loading" key="loading">
                             <td colspan="5" class="text-center py-8 text-grey-lighten-1">กำลังโหลดข้อมูล...</td>
                        </tr>
                         <tr v-else-if="filteredProjects.length === 0" key="empty">
                             <td colspan="5" class="text-center py-16 text-grey-lighten-1">
                                <v-icon icon="mdi-folder-open-outline" size="64" class="mb-4 opacity-50"></v-icon>
                                <div>ไม่พบข้อมูลในหมวดหมู่นี้</div>
                             </td>
                        </tr>
                        <tr v-else v-for="item in filteredProjects" :key="item.id" class="hover-bg-white-5 transition-colors">
                            <td class="py-4">
                                <v-img 
                                    :src="getOptimizedImage(item.image) || 'https://via.placeholder.com/150'" 
                                    width="100" 
                                    height="60" 
                                    cover 
                                    class="rounded-lg bg-grey-darken-3"
                                    error-src="https://via.placeholder.com/150?text=Error"
                                ></v-img>
                            </td>
                            <td class="text-white font-weight-medium py-6 text-h6">{{ item.title }}</td>
                            <td class="text-grey-lighten-1 text-h6">{{ item.category }}</td>
                            <td>
                                <v-chip 
                                    :color="item.status === 'เผยแพร่' ? 'green' : item.status === 'เก็บถาวร' ? 'grey' : 'orange'" 
                                    size="small" 
                                    variant="tonal" 
                                    class="font-weight-bold"
                                >
                                    {{ item.status }}
                                </v-chip>
                            </td>
                            <td class="text-right">
                                <v-btn icon="mdi-pencil" size="small" variant="text" color="blue" @click="handleEditProject(item)"></v-btn>
                                <v-btn icon="mdi-delete" size="small" variant="text" color="red" @click="handleDeleteProject(item.id)"></v-btn>
                            </td>
                        </tr>
                    </TransitionGroup>
                </v-table>
            </v-card>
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
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import Swal from 'sweetalert2'

definePageMeta({
  middleware: 'auth',
  layout: 'default' 
})

const { getOptimizedImage } = useImageHelper()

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
const projects = ref([])
const loading = ref(false)
const dialog = ref(false)
const saving = ref(false)
const activeTab = ref('all')

// Settings state
const settingsForm = ref({ 
    name: '', 
    bio: '', 
    contact_email: '',
    hero_title: 'CRAFTING',
    hero_subtitle: 'DIGITAL MAGIC',
    exp_years: '2+',
    projects_count: '15+',
    satisfaction_rate: '100%',
    about_image: ''
})
const savingSettings = ref(false)

const filteredProjects = computed(() => {
    if (activeTab.value === 'all') return projects.value
    return projects.value.filter(p => p.status === activeTab.value)
})

const draftProjectsCount = computed(() => {
    return projects.value.filter(p => p.status === 'ร่าง').length
})

// Form Data
const form = ref({
    id: null,
    title: '',
    category: '',
    description: '',
    image: '',
    status: 'ร่าง'
})

const statusOptions = ['เผยแพร่', 'ร่าง', 'เก็บถาวร']

const fetchProjects = async () => {
    loading.value = true
    try {
        const data = await $fetch('/api/projects')
        projects.value = data
    } catch (error) {
        console.error('Error fetching projects:', error)
    } finally {
        loading.value = false
    }
}

const fetchSettings = async () => {
    try {
        const data = await $fetch('/api/settings')
        if (data) {
            settingsForm.value = { ...settingsForm.value, ...data }
        }
    } catch (error) {
        console.error('Error fetching settings:', error)
    }
}

const handleSaveSettings = async () => {
    savingSettings.value = true
    try {
        await $fetch('/api/settings', {
            method: 'POST',
            body: settingsForm.value
        })
        Swal.fire({
            icon: 'success',
            title: 'บันทึกสำเร็จ!',
            text: 'ข้อมูลหน้าแรกถูกอัปเดตเรียบร้อยแล้ว',
            timer: 2000,
            showConfirmButton: false,
            background: '#1e1e1e',
            color: '#fff'
        })
    } catch (error) {
        console.error('Error saving settings:', error)
        Swal.fire({
            title: 'เกิดข้อผิดพลาด',
            text: 'ไม่สามารถบันทึกข้อมูลได้: ' + (error.message),
            icon: 'error',
            background: '#1e1e1e',
            color: '#fff'
        })
    } finally {
        savingSettings.value = false
    }
}

const handleSaveProject = async () => {
    if (!form.value.title || !form.value.category) return
    
    saving.value = true
    try {
        if (form.value.id) {
            // Update existing project
            await $fetch('/api/projects', {
                method: 'PUT',
                body: form.value
            })
            
            // Update local state immediately
            const index = projects.value.findIndex(p => p.id === form.value.id)
            if (index !== -1) {
                projects.value[index] = { ...form.value }
            }
        } else {
            // Create new project
            const response = await $fetch('/api/projects', {
                method: 'POST',
                body: form.value
            })
            
            if (response && response.id) {
                 projects.value.unshift({
                    ...form.value,
                    id: response.id
                 })
            }
        }

        // Reset form and close
        form.value = {
            id: null, // Reset ID
            title: '',
            category: '',
            description: '',
            image: '',
            status: 'ร่าง'
        }
        // Show success animation
        Swal.fire({
            icon: 'success',
            title: 'บันทึกสำเร็จ!',
            text: 'ข้อมูลโครงการถูกบันทึกเรียบร้อยแล้ว',
            timer: 2000,
            showConfirmButton: false,
            background: '#1e1e1e',
            color: '#fff'
        })

        dialog.value = false
        
    } catch (error) {
        console.error('Error saving project:', error)
        alert('เกิดข้อผิดพลาดในการบันทึก: ' + (error.data?.statusMessage || error.message))
    } finally {
        saving.value = false
    }
}

const handleAddProject = () => {
    form.value = {
        id: null,
        title: '',
        category: '',
        description: '',
        image: '',
        status: 'ร่าง'
    }
    dialog.value = true
}

const handleEditProject = (item) => {
    form.value = { ...item }
    dialog.value = true
}

const handleDeleteProject = async (id) => {
    const result = await Swal.fire({
        title: 'คุณแน่ใจหรือไม่?',
        text: "คุณต้องการลบไฮไลต์แมตช์นี้ใช่หรือไม่? การกระทำนี้ไม่สามารถย้อนกลับได้",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'ใช่, ลบเลย!',
        cancelButtonText: 'ยกเลิก',
        background: '#1e1e1e',
        color: '#fff'
    })

    if (result.isConfirmed) {
        try {
            // Optimistic delete (remove immediately for animation)
            const index = projects.value.findIndex(p => p.id === id)
            if (index !== -1) {
                projects.value.splice(index, 1)
            }

            await $fetch('/api/projects', {
                method: 'DELETE',
                body: { id }
            })

            Swal.fire({
                title: 'ลบสำเร็จ!',
                text: 'ข้อมูลแมตช์ถูกลบเรียบร้อยแล้ว',
                icon: 'success',
                timer: 1500,
                showConfirmButton: false,
                background: '#1e1e1e',
                color: '#fff'
            })
        } catch (error) {
            console.error('Error deleting project:', error)
            Swal.fire({
                title: 'เกิดข้อผิดพลาด',
                text: 'ไม่สามารถลบไฮไลต์แมตช์ได้: ' + (error.data?.statusMessage || error.message),
                icon: 'error',
                background: '#1e1e1e',
                color: '#fff'
            })
            // Rollback if needed (refetch)
            fetchProjects()
        }
    }
}

const handleLogout = () => {
    localStorage.removeItem('auth_token')
    sessionStorage.clear()
    router.push('/')
}

onMounted(() => {
    fetchProjects()
    fetchSettings()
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

.hover-bg-white-5:hover {
    background-color: rgba(255, 255, 255, 0.05);
}

/* Stats Cards Animation */
.stat-card {
    border: 1px solid rgba(255, 255, 255, 0.1);
    background: rgba(15, 23, 42, 0.8) !important;
    backdrop-filter: blur(10px);
    transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}
.stat-card.group:hover {
    border-color: rgba(255,255,255,0.2) !important;
    transform: translateY(-8px);
    box-shadow: 0 15px 35px -5px rgba(0,0,0,0.8);
}
.stat-card:hover .icon-wrapper {
    background: rgba(255, 255, 255, 0.1) !important;
    border-color: rgba(255, 255, 255, 0.3) !important;
    box-shadow: 0 0 15px currentColor;
}
.stat-border {
    position: absolute;
    width: 250%;
    height: 250%;
    top: -75%;
    left: -75%;
    z-index: 0;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.5s ease;
    animation: rotate-border 4s linear infinite;
}
.stat-card.group:hover .stat-border {
    opacity: 1;
}
.stat-inner {
    position: absolute;
    top: 1px;
    left: 1px;
    right: 1px;
    bottom: 1px;
    border-radius: 19px;
    z-index: 1;
}
.stat-content {
    position: relative;
    z-index: 2;
}
@keyframes rotate-border {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}
</style>
