<template>
  <!-- หากมีข้อมูลให้แสดงปุ่ม -->
  <v-container v-if="questionsData.length" fluid>
    <v-row class="close">
    <v-text class="ml-10">WELCOME TO CTF FIRE</v-text>
  </v-row>
    <v-row class="mt-10">
      <v-col v-for="question in questionsData" :key="question.id" cols="12" sm="4">
        <v-card 
          :class="{'disabled-card': answeredQuestions.includes(question.questionIndex)}"
          :disabled="answeredQuestions.includes(question.questionIndex)" 
          style="height: 200px; font-size: 20px;" 
          @click="goToQuestion(question.questionIndex)"  
          rounded="xl" 
          color="block"
          block 
          class="mb-4 d-flex flex-column align-center justify-center"
        >
          <v-spacer/>
          <!-- แสดง questionIndex และชื่อคำถาม -->
          <v-text class="text-center" style="font-size: 30px;">
            {{ question.questionIndex }}. {{ question.Q_name }} 
          </v-text>
          <v-spacer/>
          <!-- แสดงคะแนนคำถามที่อยู่ด้านล่าง -->
          <v-card-subtitle class="text-center question-point" style="font-size: 20px;">
            {{ question.Q_point ? question.Q_point : '0' }}
          </v-card-subtitle>
        </v-card>
      </v-col>
    </v-row>
  </v-container>

  <!-- ขณะข้อมูลยังโหลดอยู่ -->
  <v-container v-else class="d-flex justify-center align-center close" style="height: 200px;">
    <v-progress-circular indeterminate color="primary"></v-progress-circular>
  </v-container>
</template>

<script setup>
import { ref } from 'vue';
import { collection, query, orderBy, getDocs, doc, getDoc } from 'firebase/firestore';
import { db, auth } from '@/firebase.js'; // นำเข้า Firebase และ Firestore
import { useRouter } from 'vue-router';

const questionsData = ref([]);  // เก็บข้อมูลทั้งหมดที่ดึงมาจาก Firestore
const answeredQuestions = ref([]); // เก็บรายการ questionIndex ที่ผู้ใช้ตอบแล้ว
const router = useRouter();  // เรียกใช้ router

// ฟังก์ชันดึงข้อมูลทั้งหมดจาก Firestore
const fetchQuestionsData = async () => {
  try {
    const q = query(collection(db, 'question'), orderBy('timestamp', 'asc')); // เรียงตามเวลาที่เพิ่มคำถาม
    const querySnapshot = await getDocs(q);
    
    let questions = [];
    querySnapshot.forEach((doc) => {
      questions.push({
        id: doc.id,
        ...doc.data(),  // ดึงข้อมูลทั้งหมดจากเอกสาร
      });
    });

    questionsData.value = questions;
  } catch (error) {
    console.error('Error fetching documents:', error);
  }
};

// ฟังก์ชันตรวจสอบคำถามที่ผู้ใช้ตอบแล้ว (ใช้ questionIndex)
const fetchAnsweredQuestions = async () => {
  const user = auth.currentUser;
  if (user) {
    const userRef = doc(db, 'users', user.uid);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      answeredQuestions.value = userSnap.data().answeredQuestions || [];
    }
  }
};

// ดึงข้อมูลเมื่อคอมโพเนนต์ถูกโหลด
fetchQuestionsData();
fetchAnsweredQuestions();

const goToQuestion = (questionIndex) => {
  router.push(`/question/${questionIndex}`);
};
</script>

<style scoped>
.disabled-card {
  opacity: 0.5; /* ปรับให้ opacity อ่อนลง */
  pointer-events: none; /* ปิดการคลิก */
  background-color: #48DA3591 !important;
}
.close{
  margin-top: -150px;
}
</style>
