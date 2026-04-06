<template>
    <v-container class="d-flex flex-column justify-center align-center">
      <!-- Loading Dialog -->
      <v-dialog v-model="loading" persistent width="300">
        <v-card>
          <v-card-title class="headline">Checking...</v-card-title>
          <v-card-text>Validating your answer...</v-card-text>
          <v-progress-linear indeterminate color="primary"></v-progress-linear>
        </v-card>
      </v-dialog>

      <!-- Success Dialog -->
      <v-dialog v-model="successDialog" width="300">
        <v-card>
          <v-card-title class="headline">Success</v-card-title>
          <v-card-text>Your answer is correct! Your points have been updated.</v-card-text>
          <v-card-actions>
            <v-btn color="primary" @click="closeDialog">OK</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>

      <!-- Error Dialog -->
      <v-dialog v-model="errorDialog" width="300">
        <v-card>
          <v-card-title class="headline">Incorrect</v-card-title>
          <v-card-text>Sorry, your answer is wrong. Please try again.</v-card-text>
          <v-card-actions>
            <v-btn color="primary" @click="errcloseDialog">OK</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>

      <!-- คำถาม -->
      <v-row justify="center" class="close">
        <v-col>
          <v-card class="question-card align-center" color="block" rounded="xl" style="width: 900px;height: 400px;">
            <v-row justify="center">
            <v-text style="font-size: 25px;">
              ข้อที่ {{ questionData.questionIndex }}: {{ questionData.Q_name }}
            </v-text>
            </v-row>
            <v-row class="ml-2 mr-10">
            <div style="font-size: 18px;">
              <p>คำอธิบาย : {{ questionData.Q_describe }}</p>
              <p>Answer Format : {{ questionData.Q_format}}</p>
              <p class="download-text">Download: {{ questionData.fileURL }}</p>
            </div>
            </v-row>
            <!-- คะแนนอยู่ขวาบนของการ์ด -->
            <v-chip variant="flat" class="point-badge text-center" rounded color="secondary" size="small" >
                <v-text style="font-size:15px;"> {{ questionData.Q_point }}</v-text>
            </v-chip>
          </v-card>
        </v-col>
      </v-row>
  
      <!-- Input ตอบคำถาม -->
      <v-row justify="center" class="mt-4" v-if="!answered">

        <v-col>
          <v-text-field color="block" variant="outlined" class="custom-text-field" style="width: 600px;" v-model="userAnswer" label="Your Answer"></v-text-field>
        </v-col>
        <v-col class="d-flex justify-center">
          <v-btn class="mt-2" @click="checkAnswer" color="block" block>Send</v-btn>
        </v-col>
      </v-row>
  
      <!-- ถ้าเคยตอบถูกแล้วแสดงข้อความ -->
      <v-row justify="center" class="mt-4" v-else>
        <v-col class="text-center">
          <v-alert type="success">You have already answered this question correctly.</v-alert>
        </v-col>
      </v-row>
  
      <!-- ปุ่ม Back -->
      <v-row justify="center" class="mt-2">
        <v-col class="d-flex justify-center">
          <v-btn @click="goBack" color="secondary" block>Back</v-btn>
        </v-col>
      </v-row>
    </v-container>
</template>
  
<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { collection, query, where, getDocs, doc, getDoc, updateDoc } from 'firebase/firestore';
import { db, auth } from '@/firebase.js'; // นำเข้า Firebase และ Firestore

// ดึงข้อมูล route และ router
const route = useRoute();
const router = useRouter();

const userAnswer = ref('');
const userPoint = ref(0); // ค่า point ของผู้ใช้
const questionData = ref({}); // ข้อมูลคำถาม
const answered = ref(false); // ตรวจสอบว่าผู้ใช้ตอบคำถามนี้แล้วหรือยัง
const loading = ref(false); // ใช้แสดงสถานะ Loading
const successDialog = ref(false); // ใช้แสดง Dialog เมื่อคำตอบถูกต้อง
const errorDialog = ref(false); // ใช้แสดง Dialog เมื่อคำตอบผิด

// ฟังก์ชันดึง `questionId` จาก `questionIndex`
const fetchQuestionByIndex = async () => {
  const questionIndex = route.params.questionIndex; // ดึง questionIndex จาก URL
  if (!questionIndex) {
    console.error('Question Index is missing');
    return;
  }

  try {
    // ค้นหาเอกสารที่มี `questionIndex` ตรงกับใน URL
    const q = query(collection(db, 'question'), where('questionIndex', '==', Number(questionIndex)));
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      const questionDoc = querySnapshot.docs[0];
      questionData.value = questionDoc.data();
      await checkIfAnswered(questionDoc.data().questionIndex); // ตรวจสอบว่าเคยตอบคำถามนี้หรือไม่ (ใช้ questionIndex)
    } else {
      console.error('No question found with the given index');
    }
  } catch (error) {
    console.error('Error fetching question by index:', error);
  }
};

// ฟังก์ชันเช็คว่าผู้ใช้เคยตอบคำถามแล้วหรือยัง
const checkIfAnswered = async (questionIndex) => {
  const user = auth.currentUser;
  if (user) {
    const userRef = doc(db, 'users', user.uid);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      const answeredQuestions = userSnap.data().answeredQuestions || [];
      answered.value = answeredQuestions.includes(questionIndex); // เช็คโดยใช้ questionIndex
    }
  }
};
const checkAnswer = async () => {
  loading.value = true; // แสดงหน้า Loading
  const correctAnswer = questionData.value.Q_answer.trim().toLowerCase(); // แปลงคำตอบที่ถูกให้เป็นตัวพิมพ์เล็กและลบช่องว่าง
  const userResponse = userAnswer.value.trim().toLowerCase(); // แปลงคำตอบของผู้ใช้ให้เป็นตัวพิมพ์เล็กและลบช่องว่าง

  if (userResponse === correctAnswer) {
    // ถ้าคำตอบถูกต้อง อัปเดต point ของผู้ใช้ใน Firestore
    const user = auth.currentUser;
    if (user) {
      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        const currentPoints = userSnap.data().point || 0;
        const newPoints = currentPoints + questionData.value.Q_point;

        // อัปเดตคะแนนและเพิ่ม questionIndex ที่ตอบถูกเข้าไปในรายการ
        await updateDoc(userRef, {
          point: newPoints,
          answeredQuestions: [...(userSnap.data().answeredQuestions || []), questionData.value.questionIndex], // บันทึก questionIndex
        });

        userPoint.value = newPoints;
        answered.value = true; // ตั้งค่าว่าเคยตอบแล้ว
        successDialog.value = true; // เปิด Dialog แสดงผลลัพธ์
      }
    }
  } else {
    errorDialog.value = true; // แสดง Dialog เมื่อคำตอบผิด
  }

  loading.value = false; // ปิดหน้า Loading
};


// ปิด Dialog และ Redirect ไปหน้า Home
const closeDialog = () => {
  successDialog.value = false;
  errorDialog.value = false;
  router.push('/Home');
};
const errcloseDialog = () => {
  errorDialog.value = false;
};
// ฟังก์ชันย้อนกลับ
const goBack = () => {
  router.push('/Home'); // กลับไปหน้าหลัก
};

// เรียกใช้ฟังก์ชันตอนหน้าโหลด
onMounted(() => {
  fetchQuestionByIndex();
});
</script>

<style scoped>


.question-card {
  padding: 20px;
  background-color: #f16c69;
}

.point-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  font-size: 16px;
  font-weight: bold;
}

.mt-4 {
  margin-top: 16px;
}

.mt-2 {
  margin-top: 8px;
}
.custom-text-field .v-input__control {
  background-color: var(--v-theme-surface); /* พื้นหลังดึงจากธีม */
  color: var(--v-theme-on-surface); /* สีข้อความดึงจากธีม */
}
.close{
    margin-top: -100px;
}
</style>
