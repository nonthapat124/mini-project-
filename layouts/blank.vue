<template>
    <v-app>
        <v-main class="bg-slate-900">
            <slot />
        </v-main>
    </v-app>
</template>

<style scoped>
.bg-slate-900 {
    background-color: #0f172a !important;
    min-height: 100vh;
}
</style>
