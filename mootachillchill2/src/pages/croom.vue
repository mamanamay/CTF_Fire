<template>
  <div class="page-container">
    <!-- หัวข้อหลัก -->
    <div class="header">
      <h1>เปิดโต๊ะใหม่</h1>
    </div>


    <!-- กล่องไอเทมกรุ้ปอยู่กึ่งกลาง --> 

    <!-- เรียงกล่องเมนูในแถวเดียวกัน -->
    <v-container class="menu-container mt-10">
      <v-row class="justify-center">
        <!-- เมนูจำนวนคน -->
        <v-col cols="12" md="4">
          <div class="menu-item">
            <div class="menu-label">จำนวนคน</div>
            <v-menu>
              <template v-slot:activator="{ props }">
                <v-btn color="bgblock" v-bind="props">
                  {{ selectedPeople || 'เลือกจำนวนคน' }}
                  <v-icon v-if="selectedPeople">mdi-check</v-icon>
                </v-btn>
              </template>
              <v-list>
                <v-list-item @click="selectPeople('3 คน')">
                  <v-list-item-title>3 คน</v-list-item-title>
                </v-list-item>
                <v-list-item @click="selectPeople('4 คน')">
                  <v-list-item-title>4 คน</v-list-item-title>
                </v-list-item>
                <v-list-item @click="selectPeople('5 คน')">
                  <v-list-item-title>5 คน</v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          </div>
        </v-col>

        <!-- เมนูประเภทโต๊ะ -->
        <v-col cols="12" md="4">
          <div class="menu-item">
            <div class="menu-label">ประเภทโต๊ะ</div>
            <v-menu>
              <template v-slot:activator="{ props }">
                <v-btn color="bgblock" v-bind="props">
                  {{ selectedTableType || 'เลือกประเภทโต๊ะ' }}
                  <v-icon v-if="selectedTableType">mdi-check</v-icon>
                </v-btn>
              </template>
              <v-list>
                <v-list-item @click="selectTableType('สาธารณะ')">
                  <v-list-item-title>สาธารณะ</v-list-item-title>
                </v-list-item>
                <v-list-item @click="selectTableType('ส่วนตัว')">
                  <v-list-item-title>ส่วนตัว</v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          </div>
        </v-col>
      </v-row>
    </v-container>

    <!-- ปุ่มเปิดโต๊ะ -->
    <div class="footer">
      <v-container>
        <v-row align="center" justify="center">
          <v-col cols="auto">
            <v-btn color="bgblock" size="large" @click="createRoom">เปิดโต๊ะ</v-btn>
          </v-col>
        </v-row>
      </v-container>
    </div>
  </div>
</template>

<script>
import { db } from '@/firebase';  // นำเข้า Firestore
import { doc, setDoc } from 'firebase/firestore';  // สำหรับการบันทึกห้องแชทใหม่
import { useRouter } from 'vue-router';  // สำหรับการเปลี่ยนเส้นทางไปยังห้องแชท
import food from '@/components/toggletheme.vue';  // นำเข้า food.vue

export default {
  components: {
    food
  },
  data() {
    return {
      selectedPeople: '',  // เก็บจำนวนคนที่เลือก
      selectedTableType: ''  // เก็บประเภทโต๊ะที่เลือก
    };
  },
  methods: {
    // ฟังก์ชันเลือกจำนวนคน
    selectPeople(people) {
      this.selectedPeople = people;
    },
    // ฟังก์ชันเลือกประเภทโต๊ะ
    selectTableType(tableType) {
      this.selectedTableType = tableType;
    },
    // ฟังก์ชันสร้างห้องใหม่
      // createRoom method in CreateRoom.vue
    async createRoom() {
      if (!this.selectedPeople || !this.selectedTableType) {
        alert('กรุณาเลือกจำนวนคนและประเภทโต๊ะ');
        return;
      }

      const roomId = Math.random().toString(36).substring(2, 15);  // สร้าง Room ID แบบสุ่ม

      // บันทึกข้อมูลห้องใน Firestore
      await setDoc(doc(db, 'chatRooms', roomId), {
        people: this.selectedPeople,  // จำนวนคน
        tableType: this.selectedTableType,  // ประเภทโต๊ะ
        activeUsers: 0,  
        isActive: true,  
        createdAt: new Date(),
      });

      // นำผู้ใช้ไปยังห้องแชทที่สร้าง
      this.$router.push({ path: `/chat/${roomId}` });  // ตรวจสอบเส้นทางและ roomId
    }
  }
};
</script>

<style scoped>
/* เพิ่มสไตล์สำหรับ container ทั้งหมด */
.page-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh; /* ทำให้เต็มความสูงของหน้าจอ */
}

.header, .sub-header, .item-group {
  margin-bottom: 20px; /* เพิ่มระยะห่างระหว่างส่วนต่าง ๆ */
}

.menu-container {
  margin-top: 67px; /* เพิ่มระยะห่างด้านบนให้กับกล่องเมนู */
}

.footer {
  margin-top: auto; /* ทำให้ปุ่มอยู่ที่ด้านล่างสุด */
  padding: 20px;
  text-align: center;
}

/* สไตล์ของหัวข้อหลัก */
.header {
  text-align: center;
  padding-top: 20px;
}

h1 {
  font-size: 1.3em;
}

/* สไตล์ของหัวข้อย่อย */
.sub-header {
  text-align: left;
  margin-left: 400px;
  margin-bottom: 20px; /* เพิ่มระยะห่างจากหัวข้อย่อย */
}

h2 {
  font-size: 0.8em;
}

/* เพิ่ม margin-top ให้กับ item-group เพื่อเว้นระยะ */
.item-group {
  margin-top: 20px;
}

/* สไตล์สำหรับ label ของเมนูและการจัดตำแหน่งของกล่องเมนู */
.menu-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.menu-label {
  font-size: 0.8em;
  font-weight: bold;
  margin-bottom: 10px; /* เพิ่มระยะห่างระหว่าง label กับกล่องเมนู */
}

.v-list-item-title {
  font-size: 0.5em; /* ปรับขนาดตามที่ต้องการ */
}

.v-btn {
  font-size: 0.5em; /* ปรับขนาดตัวอักษรของปุ่มเมนู */
}

</style>
