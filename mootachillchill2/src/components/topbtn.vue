<template>
  <v-container>
    <v-row justify="end">
      <!-- แสดงคะแนน -->
      <v-col class="posi" cols="5">
        <!-- แสดงคะแนนเมื่อมีข้อมูล -->
        <v-chip variant="flat" color="secondary" rounded="pill" v-if="point !== null" class="point">
          <v-card-text style="font-size: 20px;">Point: {{ point }}</v-card-text>
        </v-chip>
        <!-- ปุ่มเปลี่ยนธีม -->
        <v-btn color="secondary" icon="mdi-weather-night" v-if="isDark" @click="toggleTheme" class="theme-toggle-btn" />
        <v-btn color="secondary" icon="mdi-weather-sunny" v-else @click="toggleTheme" class="theme-toggle-btn" />
        <!-- ปุ่มไปยังหน้า user เมื่อมี userId -->
        <v-btn color="secondary" icon="mdi-account-circle" v-if="puserId" :to="`/user/${puserId}`" class="user-btn" />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { useTheme } from 'vuetify'
import { computed, ref, onMounted } from 'vue'
import { auth, db } from '@/firebase' // นำเข้า Firebase Authentication
import { doc, onSnapshot } from 'firebase/firestore'
import { onAuthStateChanged } from 'firebase/auth'

const theme = useTheme()

// ตรวจสอบว่าเป็นธีมมืดหรือไม่
const isDark = computed(() => theme.global.current.value.dark)

// ฟังก์ชันสลับธีมระหว่าง 'lightTheme' และ 'darkTheme'
function toggleTheme() {
  theme.global.name.value = isDark.value ? 'lightTheme' : 'darkTheme'
  localStorage.setItem('user-theme', theme.global.name.value) // บันทึกธีมลงใน localStorage
}

const point = ref(null); // เก็บคะแนน
const puserId = ref(null); // เก็บ userId ของผู้ใช้

// ฟังก์ชันดึงข้อมูลผู้ใช้และอัปเดตคะแนนแบบเรียลไทม์ด้วย onSnapshot
const getUserData = async () => {
  if (puserId.value) {
    const userDocRef = doc(db, 'users', puserId.value)
    // ใช้ onSnapshot เพื่อดึงข้อมูลและอัปเดตคะแนนแบบเรียลไทม์
    onSnapshot(userDocRef, (docSnapshot) => {
      if (docSnapshot.exists()) {
        point.value = docSnapshot.data().point || 0 // อัปเดตคะแนน
        console.log("คะแนนของผู้ใช้:", point.value) // เพิ่มการดีบัก
      } else {
        point.value = 0 // กำหนดค่าเริ่มต้นหากไม่มีข้อมูล
      }
    }, (error) => {
      console.error("Error fetching point:", error)
    })
  } else {
    console.error("puserId is null, cannot fetch user data")
  }
}

// เมื่อ component ถูกโหลด
onMounted(() => {
  // ดึงค่าธีมจาก localStorage ถ้ามี
  const savedTheme = localStorage.getItem('user-theme')
  if (savedTheme) {
    theme.global.name.value = savedTheme
  }

  // ตรวจสอบผู้ใช้ใน Firebase Auth
  onAuthStateChanged(auth, (user) => {
    if (user) {
      puserId.value = user.uid // เก็บ user ID
      console.log("User ID:", puserId.value) // ตรวจสอบการดีบัก
      getUserData() // ดึงข้อมูลผู้ใช้
    } else {
      puserId.value = null // ไม่มีผู้ใช้
      console.log("No user logged in.")
    }
  })
})
</script>

<style scoped>
.theme-toggle-btn {
  position: fixed;
  top: 25px;
  right: 90px;
  z-index: 1000;
  font-size: 25px;
}
.user-btn {
  position: fixed;
  top: 25px;
  right: 20px;
  z-index: 1000;
  font-size: 25px;
}
.point {
  position: fixed;
  top: 35px;
  right: 150px;
  z-index: 1000;
  font-size: 25px;
}
</style>
