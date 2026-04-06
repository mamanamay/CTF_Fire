<template>
  <v-container>

    <!-- Input field and button in the bottom-right corner -->
    <div class="input-container">
      <input v-model="message" @keyup.enter="postMessage" placeholder="พิมพ์ข้อความที่นี่..." />
      <button @click="postMessage">ส่ง</button>
    </div>

    <!-- Loop through messages and display each message at a random position -->
    <div v-for="(msg, index) in messages" :key="index" :style="msg.style" class="message">
      {{ msg.text }}
    </div>
  </v-container>
</template>

<script>
import { db } from '../firebase'; // นำเข้า Firestore จาก firebase.js
import { collection, addDoc, onSnapshot, doc, deleteDoc, Timestamp } from 'firebase/firestore';

export default {
  data() {
    return {
      message: '', // ข้อความที่พิมพ์ใน input
      messages: [] // เก็บข้อความทั้งหมดและสไตล์
    };
  },
  mounted() {
    // ฟังก์ชันสำหรับดึงข้อมูลจาก Firestore และแสดงผล
    this.getMessages();
  },
  methods: {
    async postMessage() {
      if (this.message.trim()) {
        const newMessage = {
          text: this.message,
          timestamp: Timestamp.now(), // บันทึกเวลาปัจจุบันลงใน Firestore
        };
        
        // บันทึกข้อความลง Firestore
        try {
          await addDoc(collection(db, 'messages'), newMessage);
          console.log('Message saved to Firestore');
        } catch (e) {
          console.error('Error adding document: ', e);
        }

        // ล้าง input field หลังจากส่งข้อความ
        this.message = '';
      }
    },
    getRandomPosition() {
      const x = Math.random() * 80; // ตำแหน่งแบบสุ่ม (left)
      const y = Math.random() * 80; // ตำแหน่งแบบสุ่ม (top)
      return `position: absolute; top: ${y}%; left: ${x}%;`; // คืนค่า CSS สไตล์
    },
    getMessages() {
      // ดึงข้อมูลข้อความจาก Firestore
      onSnapshot(collection(db, 'messages'), (snapshot) => {
        this.messages = snapshot.docs.map(doc => ({
          id: doc.id,
          text: doc.data().text,
          timestamp: doc.data().timestamp,
          style: this.getRandomPosition()
        }));
        
        // ตรวจสอบเวลาผ่านไป 30 นาทีและลบข้อความ
        this.messages.forEach((msg) => {
          const now = Timestamp.now().seconds;
          const messageTime = msg.timestamp.seconds;
          
          if (now - messageTime > 1800) { // 1800 วินาที = 30 นาที
            this.deleteMessage(msg.id);
          }
        });
      });
    },
    async deleteMessage(id) {
      try {
        await deleteDoc(doc(db, 'messages', id)); // ลบเอกสารใน Firestore
        console.log('Message deleted from Firestore');
      } catch (e) {
        console.error('Error deleting document: ', e);
      }
    }
  }
};
</script>


<style scoped>
/* ปรับขนาดของข้อความใน h1 */
.page-title {
  padding: 20px ;
  height: 150px;
  font-size: 60px; /* ขนาดตัวอักษรของ h1 */
  display: flex;
  background-image: url(../assets/picture/IMG_6760.PNG);
  background-origin: content-box;
  background-position: -20px -10px;
  background-size: 320px 100%;
}

/* ขนาดของรูปภาพใน h1 */
.page-title img {
  width: 1000px; /* ขนาดกว้างของรูปภาพ */
  height: auto; /* ขนาดสูงของรูปภาพให้สัดส่วนถูกต้อง */
  vertical-align: middle; /* จัดตำแหน่งแนวตั้งของรูปภาพ */
  position: absolute; /* ใช้การจัดตำแหน่งแบบ absolute */
  top: 500; /* ขยับไปที่ขอบบน */
  left: 0; /* ขยับไปที่ขอบซ้าย */
}

/* กล่องข้อความแบบสุ่ม */
.message {
  position: absolute;
  color: "primary"; /* สีข้อความให้เห็นชัด */
  padding: 10px;
  border-radius: 5px;
  max-width: 600px; /* ขยายขนาดของกล่องข้อความ */
  word-wrap: break-word; /* ตัดบรรทัดข้อความตามขนาดกล่อง */
  z-index: 10;
}

/* ตำแหน่ง input และปุ่มที่มุมขวาล่าง */
.input-container {
  position: fixed;
  bottom: 20px;
  right: 20px;
  display: flex;
  gap: 10px;
  width: 100%; /* ขยายให้เต็มความกว้าง */
  max-width: 600px; /* กำหนดขนาดใหญ่ขึ้น */
}

/* สไตล์ของ input และปุ่ม */
input {
  flex: 1;
  padding: 12px;
  font-size: 48px;
  border-radius: 5px;
  border: 1px solid #ccc;
}

button {
  padding: 12px 20px;
  font-size: 56px;
  background-color: "text";
  color: "primary";
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

button:hover {
  background-color: "text";
}
</style>
