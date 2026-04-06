<script setup>
import { ref, onMounted } from 'vue';
import { db, auth } from '@/firebase.js';
import { doc, onSnapshot } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';

const point = ref(0);
const puserId = ref(null);

// ฟังก์ชันดึงข้อมูลผู้ใช้และอัปเดตคะแนนแบบเรียลไทม์ด้วย onSnapshot
const getUserData = async () => {
  if (puserId.value) {
    const userDocRef = doc(db, 'users', puserId.value);
    // ใช้ onSnapshot เพื่อดึงข้อมูลและอัปเดตคะแนนแบบเรียลไทม์
    onSnapshot(userDocRef, (docSnapshot) => {
      if (docSnapshot.exists()) {
        point.value = docSnapshot.data().point || 0; // อัปเดตคะแนน
      }
    });
  }
};

// เมื่อ component ถูกโหลด
onMounted(() => {
  // ตรวจสอบสถานะผู้ใช้
  onAuthStateChanged(auth, (user) => {
    if (user) {
      puserId.value = user.uid; // เก็บ user ID
      getUserData(); // ดึงข้อมูลผู้ใช้
    }
  });
});
</script>

<template>
  <v-container>
    <v-row justify="end">
      <v-col class="posi" cols="2">
        <v-card>
        <div style="font-size: 20px;">Point: {{ point }}</div>
      </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.posi {
  position: fixed;
  top: 20px;
  right: 25px;
}
</style>
