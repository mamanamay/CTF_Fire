<script setup>
import ThemeToggleButton from '@/components/topbtn.vue';
import drawer from '@/components/drawer.vue';  
import point from '@/components/point.vue';
</script>

<template>
  <v-app>
    <!-- ใช้ drawer ที่ import มา -->
    <drawer />
    <v-row class="sss-10"></v-row>
    <v-main>
      <router-view></router-view>
    </v-main>

    <!-- ปุ่มอื่น ๆ -->
    <ThemeToggleButton />
  </v-app>
</template>
<style scoped>
.sss-10{
 margin-top: 200px;
}
</style>
