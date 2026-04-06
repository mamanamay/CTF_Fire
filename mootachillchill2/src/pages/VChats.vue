<template>
  <v-container>
    <!-- แสดงชื่อห้องแชท -->
    <h2 class="mt-150 mb-50">ห้องแชท</h2>
    <v-btn class="float-text" variant="plain" width="200" height="50" text @click="copyRoomId" :ripple="false">
      <h1>{{ roomId }}</h1> <!-- กดเพื่อคัดลอก Room ID -->
    </v-btn>

    <!-- ช่องแชท -->
    <v-row class="justify-end">
      <v-col cols="12" sm="3" md="6" class="d-flex justify-center">
        <v-card class="d-flex flex-column justify-content-between float-btn" style="height: 650px; width: 600px;">
          <v-list dense style="overflow-y: auto; flex-grow: 1;">
            <!-- แสดงข้อความทั้งหมดแบบเรียลไทม์ -->
            <v-list-item
              v-for="(message, index) in messages"
              :key="index"
              :class="{'user-message': message.username === username, 'other-message': message.username !== username}"
              class="message-item"
            >
              <v-list-item-content
                :class="{
                  'align-right': message.username === username,
                  'align-left': message.username !== username
                }"
                class="message-content"
              >
                
                <!-- แสดงชื่อผู้ใช้ด้านบน -->
                <v-list-item-title class="message-username">{{ message.username }}</v-list-item-title>
                <!-- แสดงข้อความที่ส่ง -->
                
                <v-list-item class="message-text ">{{ message.text }}</v-list-item>
                
              </v-list-item-content>
           
            </v-list-item>
            
          </v-list>

          <!-- ส่วนของการพิมพ์ข้อความ -->
          <v-card-actions class="pa-2">
            <v-text-field
              v-model="newMessage"
              append-icon="mdi-send"
              label="พิมพ์ข้อความที่นี่..."
              outlined
              dense
              clearable
              style="flex: 1;"
              @click:append="sendMessage"
              @keyup.enter="sendMessage"
            ></v-text-field>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
    
  </v-container>
</template>

<script>
import { db } from '@/firebase'; // นำเข้า Firestore
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
  doc,
  updateDoc,
  getDoc,
  deleteDoc,
  increment
} from 'firebase/firestore';

export default {
  data() {
    return {
      roomId: '', // รหัสห้องแชทจาก URL
      username: '', // ชื่อผู้ใช้จาก localStorage
      messages: [], // เก็บข้อความทั้งหมด
      newMessage: '' // ข้อความใหม่ที่พิมพ์
    };
  },
  mounted() {
    this.roomId = this.$route.params.roomId;
    this.username = localStorage.getItem('username') || 'Guest';

    // ดึงข้อมูลข้อความแบบเรียลไทม์จาก Firestore
    this.loadMessages();

    // เพิ่มผู้ใช้เข้าห้อง
    this.joinRoom();
  },
  beforeUnmount() {
    // เมื่อผู้ใช้ออกจากห้องแชท ลดจำนวนผู้ใช้ในห้อง
    this.leaveRoom();
  },
  methods: {
    // ฟังก์ชันคัดลอก Room ID
    copyRoomId() {
      if (!navigator.clipboard) {
        alert('Clipboard API ไม่รองรับในเบราว์เซอร์นี้');
        return;
      }

      navigator.clipboard
        .writeText(this.roomId)
        .then(() => {
          console.log(`คัดลอก Room ID: ${this.roomId} เรียบร้อยแล้ว`);
          alert('Room ID ถูกคัดลอกไปยังคลิปบอร์ด');
        })
        .catch(err => {
          console.error('Error copying text: ', err);
          alert('การคัดลอก Room ID ล้มเหลว');
        });
    },

    // ดึงข้อความแบบเรียลไทม์จาก Firestore
    loadMessages() {
      const messagesCollection = collection(db, 'chatRooms', this.roomId, 'messages');
      const messagesQuery = query(messagesCollection, orderBy('timestamp')); // เรียงข้อความตามเวลา

      onSnapshot(messagesQuery, snapshot => {
        this.messages = snapshot.docs.map(doc => ({
          ...doc.data(),
          id: doc.id
        }));
      });
    },

    // ฟังก์ชันส่งข้อความ
    async sendMessage() {
      if (this.newMessage.trim() !== '') {
        try {
          // เพิ่มข้อความใหม่ลงใน Firestore
          await addDoc(collection(db, 'chatRooms', this.roomId, 'messages'), {
            text: this.newMessage,
            username: this.username,
            timestamp: serverTimestamp() // เพิ่ม timestamp เพื่อเรียงลำดับข้อความ
          });
          this.newMessage = ''; // ล้างข้อความหลังจากส่ง
        } catch (error) {
          console.error('Error sending message:', error);
        }
      }
    },

    // ฟังก์ชันเพิ่มผู้ใช้เข้าห้องแชท
    async joinRoom() {
      const roomRef = doc(db, 'chatRooms', this.roomId);
      const roomDoc = await getDoc(roomRef);

      if (roomDoc.exists()) {
        // เพิ่ม activeUsers ในห้องแชท
        await updateDoc(roomRef, {
          activeUsers: increment(1) // เพิ่มจำนวนผู้ใช้ในห้อง
        });
      }
    },

    // ฟังก์ชันลดจำนวนผู้ใช้เมื่อออกจากห้องแชท
    async leaveRoom() {
      const roomRef = doc(db, 'chatRooms', this.roomId);
      const roomDoc = await getDoc(roomRef);

      if (roomDoc.exists()) {
        const currentActiveUsers = roomDoc.data().activeUsers || 0;

        if (currentActiveUsers > 1) {
          // ลด activeUsers เมื่อยังมีผู้ใช้อยู่ในห้อง
          await updateDoc(roomRef, {
            activeUsers: increment(-1)
          });
        } else {
          // ถ้าไม่มีผู้ใช้ในห้องแล้ว ให้ลบห้องแชท
          await deleteDoc(roomRef);
          console.log(`ห้องแชท ${this.roomId} ถูกลบแล้ว`);
        }
      }
    }
  }
};
</script>

<style scoped>
.float-btn {
  position: fixed;
  bottom: 30px;
  right: 20px;
}
.float-text {
  position: fixed;
  top: 120px;
  left: 130px;
}
.message-item {
  margin-bottom: 20px;
}

.message-content {
  max-width: 60%; /* กำหนดขนาดกล่องข้อความ */
}

.user-message .message-content {
  background-color: #46a706;
  text-align: right;
  align-self: flex-end; /* ทำให้ข้อความของผู้ใช้ไปทางขวา */
}

.other-message .message-content {
  background-color: #f77c86;
  text-align: left;
  align-self: flex-start; /* ทำให้ข้อความของคนอื่นไปทางซ้าย */
}

.message-username {
  font-size: 30px;
  font-weight: bold;
  margin-bottom: 2px;
}

.message-text {
  font-size: 25px;
  font-weight: bold;
  
}
</style>
