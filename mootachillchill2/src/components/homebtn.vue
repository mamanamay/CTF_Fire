<template>
    <v-btn variant="plain" :ripple="false" icon class="home-btn" :to="'/Home'">
        <img src="/src/assets/picture/IMG_2671.png" alt="Button Image" width="70" height="auto" />
    </v-btn>

  </template>
  
  <script setup>

  </script>
  
  <style scoped>
  .home-btn {
    opacity: 1;
    position: fixed;
    top: 10px;
    left: 10px;
    z-index: 1000;
    color: var(--v-theme-text); 
    border: none !important;  
    box-shadow: none !important; 
  }
  </style>
  