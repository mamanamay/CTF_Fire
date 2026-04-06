<script setup>
import ThemeToggleButton from '@/components/toggletheme.vue'
</script>

<template>
    <v-app>
      <router-view></router-view>
      <v-container class="d-flex justify-center">
        <ThemeToggleButton />
      </v-container>

    </v-app>
  </template>
  