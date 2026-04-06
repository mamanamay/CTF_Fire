<template>

  <v-container v-if="filteredQuestions.length" fluid>
  <v-row align="start" class="close ml-5 mb-5">
  <v-text>Filtered Question </v-text>
  </v-row>
    <v-row >
      <v-col v-for="question in filteredQuestions" :key="question.id" cols="12" sm="4">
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
import { ref, onMounted, watch } from 'vue';
import { collection, query, where, getDocs, doc, getDoc ,orderBy } from 'firebase/firestore';
import { db, auth } from '@/firebase.js'; // นำเข้า Firebase และ Firestore
import { useRouter, useRoute } from 'vue-router';

const filteredQuestions = ref([]);  // เก็บข้อมูลคำถามที่ผ่านการกรองแล้ว
const answeredQuestions = ref([]); // เก็บรายการ questionIndex ที่ผู้ใช้ตอบแล้ว
const router = useRouter();  // เรียกใช้ router
const route = useRoute(); // ใช้ route เพื่อนำคะแนนกรองจาก query params

// ฟังก์ชันดึงคำถามที่กรองตามคะแนน
const fetchFilteredQuestions = async (minScore, maxScore) => {
  try {
    const q = query(
      collection(db, 'question'), 
      where('Q_point', '>=', Number(minScore)),
      where('Q_point', '<=', Number(maxScore)),
    );
    const querySnapshot = await getDocs(q);
    
    let questions = [];
    querySnapshot.forEach((doc) => {
      questions.push({
        id: doc.id,
        ...doc.data(),
      });
    });
    questions.sort((a, b) => a.timestamp - b.timestamp);
    filteredQuestions.value = questions;
  } catch (error) {
    console.error('Error fetching filtered questions:', error);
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

// ฟังก์ชันไปยังหน้าคำถามที่เลือก
const goToQuestion = (questionIndex) => {
  router.push(`/question/${questionIndex}`);
};

// เรียกใช้ฟังก์ชันเมื่อหน้าถูกโหลดและใช้ query params
onMounted(() => {
  const minScore = route.query.minScore || 0;
  const maxScore = route.query.maxScore || 1000;

  fetchFilteredQuestions(minScore, maxScore);
  fetchAnsweredQuestions();
});

// Watch route.query เพื่อดึงข้อมูลใหม่ทุกครั้งที่เปลี่ยนแปลง
watch(() => route.query, (newQuery) => {
  const minScore = newQuery.minScore || 0;
  const maxScore = newQuery.maxScore || 1000;

  fetchFilteredQuestions(minScore, maxScore);
});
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
