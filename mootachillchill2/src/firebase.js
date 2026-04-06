import { initializeApp } from "firebase/app"
import { connectAuthEmulator, getAuth } from 'firebase/auth'
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore"
import { connectFunctionsEmulator, getFunctions, httpsCallable } from "firebase/functions"
import { connectStorageEmulator, getStorage } from "firebase/storage"

// Firebase Configuration สำหรับ Production
const firebaseConfig = {
  apiKey: "AIzaSyAt6fHc5tMk0MIJk2RK3_wOjBV8oUvwJug",
  authDomain: "mootachillchill.firebaseapp.com",
  databaseURL: "https://mootachillchill-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "mootachillchill",
  storageBucket: "mootachillchill.appspot.com",
  messagingSenderId: "363748135117",
  appId: "1:363748135117:web:a3d83e087f959f5b62d984",
  measurementId: "G-H2WM3LH0FM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const db = getFirestore(app)
const storage = getStorage(app)
const functions = getFunctions(app)

// ตรวจสอบว่าอยู่ใน environment ไหน
if (process.env.NODE_ENV === 'development') {
  // ถ้าอยู่ใน Development ให้เชื่อมต่อกับ Firebase Emulator
  connectAuthEmulator(auth, "http://localhost:9099", { disableWarnings: true })
  connectFirestoreEmulator(db, 'localhost', 8080)
  connectFunctionsEmulator(functions, "localhost", 5001)
  connectStorageEmulator(storage, "localhost", 9199)
}

// ฟังก์ชันเพื่อเรียกใช้ Cloud Functions
const call = async (functionName, params) => {
  try {
    let callableFunctions = httpsCallable(functions, functionName)
    let res = await callableFunctions(params)
    if (res.data.success) {
      return res.data
    } else if (res.data.success === false) {
      console.log(res.data.reason)
    }
  } catch (err) {
    console.log(err)
  }
}

export { app, auth, call, db, functions, storage }
