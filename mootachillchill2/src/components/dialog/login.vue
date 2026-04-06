<template>
  <v-dialog v-model="loginDialog" max-width="500px">
    <v-card color="background">
      <v-card-title>{{ isSignUp ? 'Sign Up' : 'Login' }}</v-card-title>
      <v-card-text>
        <!-- ฟิลด์กรอก Username -->
        <v-text-field v-model="username" label="Username" required></v-text-field>

        <!-- ฟิลด์กรอก Email สำหรับ Sign Up -->
        <v-text-field v-if="isSignUp" v-model="email" label="Email" required></v-text-field>

        <!-- ฟิลด์กรอกรหัสผ่าน พร้อมปุ่มดูรหัสผ่าน -->
        <v-text-field 
          v-model="password" 
          :type="showPassword ? 'text' : 'password'" 
          label="Password" 
          :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'" 
          @click:append-inner="togglePasswordVisibility" 
          required
        ></v-text-field>

        <!-- ฟิลด์ยืนยันรหัสผ่าน สำหรับ Sign Up -->
        <v-text-field 
          v-if="isSignUp" 
          v-model="confirmPassword" 
          :type="showPassword ? 'text' : 'password'" 
          label="Confirm Password" 
          :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'" 
          @click:append-inner="togglePasswordVisibility" 
          required
        ></v-text-field>

        <v-btn color="primary" @click="isSignUp ? signUp() : login()">
          {{ isSignUp ? 'Sign Up' : 'Login' }}
        </v-btn>
        <v-btn color="secondary" @click="closeDialog">Cancel</v-btn>
      </v-card-text>

      <v-divider />

      <!-- ปุ่มสลับระหว่างการ Login กับ Sign Up -->
      <v-card-actions>
        <v-btn text @click="toggleSignUp">
          {{ isSignUp ? 'Already have an account? Login' : "Don't have an account? Sign Up" }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
import { auth, db } from '@/firebase'; // นำเข้า Firestore และ auth
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { setDoc, doc, getDocs, query, collection, where } from 'firebase/firestore';

export default {
  data() {
    return {
      loginDialog: false,
      username: '', // Username ที่กรอกเข้ามา
      email: '', // Email ที่กรอกเข้ามา (เฉพาะ Sign Up)
      password: '',
      confirmPassword: '', // ยืนยันรหัสผ่าน (เฉพาะ Sign Up)
      showPassword: false, // แสดงหรือซ่อนรหัสผ่าน
      role: 'user', // ค่าเริ่มต้นของ role เป็น 'user'
      isSignUp: false, // ตัวแปรสำหรับสลับระหว่าง login กับ sign up
    };
  },
  methods: {
    openDialog() {
      this.loginDialog = true;
    },
    closeDialog() {
      this.resetForm(); // รีเซ็ตข้อมูลเมื่อปิด dialog
      this.loginDialog = false;
    },
    toggleSignUp() {
      this.isSignUp = !this.isSignUp;
      this.resetForm(); // รีเซ็ตข้อมูลเมื่อสลับระหว่าง login และ sign up
    },
    togglePasswordVisibility() {
      this.showPassword = !this.showPassword;
    },
    resetForm() {
      // รีเซ็ตค่าของฟอร์ม
      this.username = '';
      this.email = '';
      this.password = '';
      this.confirmPassword = '';
      this.showPassword = false;
    },
    // ฟังก์ชันสำหรับการ login ด้วย username
    async login() {
      try {
        const email = await this.getEmailByUsername(this.username);
        if (!email) {
          alert('Username not found');
          return;
        }

        const userCredential = await signInWithEmailAndPassword(auth, email, this.password);
        console.log('Logged in:', userCredential.user);
        this.$router.push('/home'); // Redirect after login
        this.closeDialog();
      } catch (error) {
        console.error('Login failed:', error.message);
        alert('Login failed: ' + error.message);
      }
    },
    async signUp() {
      try {
        if (!this.email || !this.username || !this.password || !this.confirmPassword) {
          alert('Please fill in all fields');
          return;
        }

        if (this.password !== this.confirmPassword) {
          alert('Passwords do not match');
          return;
        }

        if (this.password.length < 8 || !/[A-Za-z]/.test(this.password) || !/[0-9]/.test(this.password)) {
          alert('Password must be at least 8 characters long and contain both letters and numbers');
          return;
        }

        const existingUser = await this.getEmailByUsername(this.username);
        if (existingUser) {
          alert('Username is already taken');
          return;
        }

        const newUser = await createUserWithEmailAndPassword(auth, this.email, this.password);
        console.log('Account created for:', newUser.user);

        const userRef = doc(db, 'users', newUser.user.uid);
        await setDoc(userRef, {
          displayName: this.username.trim(),
          email: this.email,
          point: 0,
          role: this.role
        });

        this.$router.push('/home'); // Redirect after sign up
        this.closeDialog();
      } catch (error) {
        console.error('Sign up failed:', error.message);
        alert('Sign up failed: ' + error.message);
      }
    },
    async getEmailByUsername(username) {
      try {
        const q = query(collection(db, 'users'), where('displayName', '==', username.trim()));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const userDoc = querySnapshot.docs[0];
          return userDoc.data().email;
        }
        return null;
      } catch (error) {
        console.error('Error fetching email by username:', error);
        return null;
      }
    },
  },
};
</script>
