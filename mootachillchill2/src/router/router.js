import { auth, db } from '@/firebase.js'; // นำเข้า Firebase และ Firestore
import { doc, getDoc } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';

// ฟังก์ชันเพื่อดึง role ของผู้ใช้จาก Firestore
async function checkUserRole() {
  const user = auth.currentUser;
  if (user) {
    const userRef = doc(db, 'users', user.uid);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      const userData = userSnap.data();
      return userData.role; // return ค่า role
    }
  }
  return null;
}

// ฟังก์ชันตรวจสอบการล็อคอิน
function requireAuth(to, from, next) {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      next(); // ถ้าเข้าสู่ระบบแล้ว อนุญาตให้เข้าถึงหน้าอื่น
    } else {
      next('/Main'); // ถ้าไม่ได้เข้าสู่ระบบ Redirect ไปยังหน้า Dashboard เพื่อล็อคอินก่อน
    }
  });
}

// Route Configurations
export const routes = [
  { path: '/', redirect: '/Main' },  // Redirect จาก root ไปยังหน้า Dashboard

  {
    path: '/',
    component: () => import('@/@layouts/defult.vue'),  // ใช้ layout หลักสำหรับหน้าแอป
    beforeEnter: requireAuth, // ตรวจสอบการล็อคอินก่อนเข้าถึงหน้าใด ๆ
    children: [
      { 
        path: 'createQuestion',  // เส้นทางแบบไดนามิกสำหรับหน้า createQuestion
        component: () => import('@/pages/addQ.vue'), 
        beforeEnter: async (to, from, next) => {
          const role = await checkUserRole(); // ตรวจสอบ role ของผู้ใช้
          if (role === 'admin') {
            next(); // ถ้าเป็น admin อนุญาตให้เข้า
          } else {
            next('/Home'); // ถ้าไม่ใช่ admin, redirect ไปยังหน้า Home
          }
        },
      },
      { 
        path: 'post', 
        component: () => import('@/pages/PPost.vue') 
      },
      { 
        path: 'createroom', 
        component: () => import('@/pages/croom.vue') 
      },
      { 
        path: 'Home', 
        component: () => import('@/pages/home.vue') 
      },
      { 
        path: 'user/:id',  // เส้นทางแบบไดนามิกโดยมี id ของ user
        component: () => import('@/pages/userpage.vue') 
      },
      {
        path: '/filteredQuestions',
        component: () => import('@/pages/FilteredQuestions.vue')  // ใช้หน้าใหม่สำหรับแสดงคำถามที่กรองตามคะแนน
      },
      
      {
        path: '/question/:questionIndex',  // ใช้ questionId แทน questionIndex
        component: () => import('@/pages/question.vue')
      }
      
    ],
  },
  {
    path: '/',
    component: () => import('@/@layouts/blank.vue'),  // ใช้ layout ว่างสำหรับหน้าอื่นๆ เช่น Login
    children: [
      { 
        path: 'Main', 
        component: () => import('@/pages/DDashboard.vue') 
      }, 
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    component: () => import('@/pages/[...error].vue'),  // หน้าแสดงข้อผิดพลาดเมื่อไม่พบเส้นทาง
  },
];
