<script setup>
import { ref } from 'vue';
import { addDoc, collection, Timestamp, getDocs } from 'firebase/firestore'; 
import { getStorage, ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage'; 
import { db } from '@/firebase.js';  // นำเข้า Firestore
import { useRouter } from 'vue-router';

// เก็บค่าจากฟอร์ม
const Q_name = ref('');
const Q_answer = ref('');
const Q_describe = ref('');
const Q_point = ref(0);
const Q_format = ref(''); // ฟิลด์สำหรับ Answer Format
const file = ref(null);  // เก็บไฟล์ที่อัปโหลด
const filePreview = ref(''); // เก็บ URL ของไฟล์ที่อัปโหลดเพื่อแสดงตัวอย่าง

const message = ref('');  // เก็บข้อความแสดงผลหลังการ insert
const success = ref(false);  // เช็คว่า insert สำเร็จหรือไม่
const router = useRouter(); 
const storage = getStorage();  // เรียกใช้งาน Firebase Storage

// ฟังก์ชันสร้าง URL ของไฟล์ที่เลือกเพื่อแสดงตัวอย่าง
const previewFile = () => {
  if (file.value) {
    filePreview.value = URL.createObjectURL(file.value); // สร้าง URL เพื่อแสดงผลตัวอย่าง
  } else {
    filePreview.value = '';
  }
};

// ฟังก์ชันอัปโหลดไฟล์เข้า Firebase Storage
const uploadFile = async (file) => {
  const storageReference = storageRef(storage, `questions/${file.name}`);
  await uploadBytes(storageReference, file);
  const fileURL = await getDownloadURL(storageReference);  // ดึง URL ของไฟล์ที่อัปโหลด
  return fileURL;
};

// ฟังก์ชันเพิ่มคำถามพร้อมไฟล์
const insertQuestion = async () => {
  try {
    const questionCount = (await getDocs(collection(db, "question"))).size; // นับจำนวนคำถามทั้งหมด
    const questionIndex = questionCount + 1; // กำหนด index ของคำถามใหม่

    // อัปโหลดไฟล์ถ้ามีการอัปโหลดไฟล์
    let fileURL = '';
    if (file.value) {
      fileURL = await uploadFile(file.value); // อัปโหลดไฟล์และดึง URL ของไฟล์ที่อัปโหลด
    }

    // เพิ่มข้อมูลคำถามพร้อม URL ของไฟล์ (ถ้ามี)
    await addDoc(collection(db, "question"), {
      Q_name: Q_name.value,
      Q_answer: Q_answer.value,
      Q_describe: Q_describe.value,
      Q_format: Q_format.value,  // เก็บค่า Answer Format
      Q_point: Number(Q_point.value),
      questionIndex: questionIndex,  // เพิ่มฟิลด์ index ของคำถาม
      fileURL: fileURL, // เก็บ URL ของไฟล์ที่อัปโหลด (ถ้ามี)
      timestamp: Timestamp.now(),
    });

    message.value = 'Document successfully written';
    success.value = true;
    resetForm();
  } catch (e) {
    message.value = `Error adding document: ${e.message}`;
    success.value = false;
  }
};

// ฟังก์ชันรีเซ็ตฟอร์ม
const resetForm = () => {
  Q_name.value = '';
  Q_answer.value = '';
  Q_describe.value = '';
  Q_format.value = ''; // รีเซ็ตค่า Answer Format
  Q_point.value = 0;
  file.value = null;  // รีเซ็ตไฟล์ที่อัปโหลด
  filePreview.value = ''; // รีเซ็ตตัวอย่างไฟล์
};
</script>
<style scoped>
.close{
  margin-top: -200px;
}
</style>
<template>
  <v-container>
    <v-row class="close" justify="center">
      <v-col cols="12" md="8">
        <h1>Insert New Question</h1>

        <!-- Show success or error message -->
        <v-alert v-if="message" :type="success ? 'success' : 'error'" dismissible>
          {{ message }}
        </v-alert>

        <v-form @submit.prevent="insertQuestion">
          <v-text-field
            label="Question Name"
            v-model="Q_name"
            required
          ></v-text-field>

          <v-text-field
            label="Answer"
            v-model="Q_answer"
            required
          ></v-text-field>

          <v-text-field
            label="Description"
            v-model="Q_describe"
            required
          ></v-text-field>

          <v-text-field
            label="Points"
            v-model="Q_point"
            type="number"
            required
          ></v-text-field>

          <!-- เพิ่มฟิลด์สำหรับรับ Answer Format -->
          <v-text-field
            label="Answer Format"
            v-model="Q_format"
            required
          ></v-text-field>

          <!-- Input สำหรับอัปโหลดไฟล์ รองรับไฟล์หลายประเภท -->
          <v-file-input
            label="Upload File"
            v-model="file"
            accept="image/*,audio/*,video/*,application/*,text/*"
            prepend-icon="mdi-upload"
            @change="previewFile"
          ></v-file-input>

          <!-- แสดงตัวอย่างไฟล์ถ้าเป็นภาพ -->
          <!-- แสดงชื่อไฟล์ถ้าไม่ใช่ไฟล์ภาพ -->
          <div v-if="filePreview">
            <h4>File Preview:</h4>
            <img v-if="file.type.startsWith('image')" :src="filePreview" alt="Image Preview" style="max-width: 100%; max-height: 200px;">
            <p v-else>{{ file.name }} ({{ file.type }})</p>
          </div>

          <v-btn color="primary" type="submit">Add Question</v-btn>
        </v-form>
      </v-col>
    </v-row>
  </v-container>
</template>
