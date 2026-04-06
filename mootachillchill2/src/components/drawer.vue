<template>
    <v-navigation-drawer location="left" permanent color="primary" style="height: 100vh; position: fixed;">
      <!-- ส่วน Header ที่คงที่ -->
      <template v-slot:prepend>
        <RouterLink to="/Home" class="app-logo app-title-wrapper">
          <img :src="logo" class="logo-img" alt="My Image" />
        </RouterLink>
        <v-divider class="border-opacity-50"></v-divider>
  
        <!-- เมนูภายในที่สามารถเลื่อนได้ -->
        <v-list density="compact" v-model:opened="open">
          <v-list-group value="Home">
            <template v-slot:activator="{ props }">
              <v-list-item style="font-size: 18px;" class="custom-list-item" v-bind="props" rounded="e-pill">
                Score Range
              </v-list-item>
            </template>
  
            <!-- เมนูภายในกลุ่ม Home -->
            <v-list-item v-for="([name, minScore, maxScore], i) in homeItems" :key="i" rounded="e-pill" class="custom-list-item leaderboard-item" @click="goToScoreRange(minScore, maxScore)">
              <v-list-item-content class="leaderboard-content">
                <v-list-item-title class="list-title">{{ name }}</v-list-item-title>
                <v-list-item-subtitle class="leaderboard-point">{{ minScore }} - {{ maxScore }}</v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
          </v-list-group>
        </v-list>
  
        <v-divider class="border-opacity-50">
          <div style="font-size: 15px;">Leaderboard</div>
        </v-divider>
      </template>
  
      <!-- Leaderboard Scrollbar -->
      <div class="leaderboard-scroll">
        <v-list v-if="leaderboard.length">
          <v-list-item v-for="(user, index) in leaderboard" :key="index" class="leaderboard-item">
            <v-list-item-content class="leaderboard-content">
              <v-list-item-title class="leaderboard-title">{{ user.displayName }}</v-list-item-title>
              <v-list-item-subtitle class="leaderboard-point">{{ user.point }}</v-list-item-subtitle>
            </v-list-item-content>
          </v-list-item>
        </v-list>
      </div>
  
      <!-- ปุ่ม Log Out ที่คงที่อยู่ล่างสุด -->
      <template v-slot:append>
        <div class="pa-2">
          <v-list-item v-if="isAdmin" class="custom-list-item" prepend-icon="mdi-plus-box" :to="'/createQuestion'" link>
            Add Question
          </v-list-item>
          <v-list-item class="custom-list-item users-menu" prepend-icon="mdi-logout" @click="logout">
            Log Out
          </v-list-item>
        </div>
      </template>
    </v-navigation-drawer>
  </template>
  
  <script>
  import { onAuthStateChanged } from "firebase/auth";
  import { auth, db } from "@/firebase"; 
  import { doc, getDoc, query, collection, where, onSnapshot, getDocs } from "firebase/firestore";
  
  export default {
    data() {
      return {
        open: [],
        leaderboard: [],
        logo: new URL('/src/assets/logo.png', import.meta.url),
        homeItems: [
          ['easy', 100, 300],
          ['medium', 400, 600],
          ['hard', 700, 1000],
        ],
        role: null, // กำหนดค่า role เริ่มต้นเป็น null
        questionsByRange: [],
      };
    },
    computed: {
      isAdmin() {
        return this.role === 'admin';
      },
    },
    methods: {
      async fetchUserRole(userId) {
        try {
          const userRef = doc(db, "users", userId);
          const userSnap = await getDoc(userRef);
          if (userSnap.exists()) {
            this.role = userSnap.data().role;
          }
        } catch (error) {
          console.error("Error fetching user role:", error);
        }
      },
      logout() {
        auth.signOut().then(() => {
          this.$router.push("/");
        }).catch((error) => {
          console.error("Error logging out:", error);
        });
      },
      async fetchLeaderboard() {
        try {
          const q = query(collection(db, 'users'), where('role', '==', 'user'));
          onSnapshot(q, (querySnapshot) => {
            this.leaderboard = querySnapshot.docs
              .map(doc => ({
                displayName: doc.data().displayName,
                point: doc.data().point,
                timestamp: doc.data().timestamp,
              }))
              .sort((a, b) => b.point - a.point);
          });
        } catch (error) {
          console.error('Error fetching leaderboard:', error);
        }
      },
      async fetchQuestionsByScoreRange(minScore, maxScore) {
        try {
          const q = query(
            collection(db, 'question'), 
            where('Q_point', '>=', minScore),
            where('Q_point', '<=', maxScore)
          );
          const querySnapshot = await getDocs(q);
          
          let questions = [];
          querySnapshot.forEach((doc) => {
            questions.push({
              id: doc.id,
              ...doc.data(),
            });
          });
          return questions;
        } catch (error) {
          console.error('Error fetching questions by score range:', error);
        }
      },
      async goToScoreRange(minScore, maxScore) {
        const questions = await this.fetchQuestionsByScoreRange(minScore, maxScore);
        this.questionsByRange = questions;  // เก็บคำถามที่กรองไว้ใน questionsByRange
        this.$router.push({ path: '/filteredQuestions', query: { minScore, maxScore } });  // ทำให้ไปยังหน้าที่แสดงคำถาม
      },
    },
    mounted() {
      this.fetchLeaderboard();
      onAuthStateChanged(auth, (user) => {
        if (user) {
          this.fetchUserRole(user.uid);
        }
      });
    },
  };
  </script>
  
  <style scoped>
  .app-logo {
    display: flex;
    justify-content: center;
    align-items: center;
  }
  
  .custom-list-item {
    height: 56px;
    padding: 0 16px;
    font-size: 20px;
  }
  
  .logo-img {
    width: 120px;
    height: auto;
  }
  
  .v-list-item:hover {
    background-color: rgba(255, 255, 255, 0.75) !important;
    color: #000000;
  }
  
  .v-list-item--active {
    background-color: rgba(255, 255, 255, 0.8) !important;
    color: #00000096 !important;
  }
  
  .v-list-item:focus {
    background-color: rgb(255, 255, 255) !important;
    color: rgb(0, 0, 0) !important;
  }
  
  .leaderboard-item {
    padding: 0;
  }
  
  .leaderboard-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
  }
  
  .leaderboard-title {
    font-weight: bold;
    margin-right: 20px;
  }
  .list-title {
    margin-right: 20px;
  }
  
  .leaderboard-point {
    text-align: right;
  }
  
  .leaderboard-scroll {
    max-height: 200px;
    overflow-y: auto;
    margin-right: 10px;
  }
  
  .leaderboard-scroll::-webkit-scrollbar {
    width: 8px;
  }
  
  .leaderboard-scroll::-webkit-scrollbar-track {
    background: transparent;
  }
  
  .leaderboard-scroll::-webkit-scrollbar-thumb {
    background-color: #F9F9F958;
    border-radius: 10px;
  }
  
  .leaderboard-scroll::-webkit-scrollbar-thumb:hover {
    background-color: #FFFFFF98;
  }
  </style>
  